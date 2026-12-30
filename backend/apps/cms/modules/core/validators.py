import os
from io import BytesIO
from urllib.parse import urlparse

from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.files.uploadedfile import InMemoryUploadedFile
from PIL import Image, ImageOps


ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
ALLOWED_DOCUMENT_EXTENSIONS = {".pdf", ".doc", ".docx"}


def validate_image_file(file_obj) -> None:
    ext = os.path.splitext(file_obj.name)[1].lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise ValidationError(
            f"Unsupported image extension '{ext}'. Allowed: {', '.join(sorted(ALLOWED_IMAGE_EXTENSIONS))}."
        )
    max_bytes = getattr(settings, "MAX_UPLOAD_IMAGE_MB", 10) * 1024 * 1024
    if file_obj.size > max_bytes:
        raise ValidationError(f"Image size exceeds {getattr(settings, 'MAX_UPLOAD_IMAGE_MB', 10)} MB limit.")

    pos = file_obj.tell()
    try:
        img = Image.open(file_obj)
        img.verify()
    except Exception as exc:
        raise ValidationError("Invalid or corrupted image file.") from exc
    finally:
        file_obj.seek(pos)


def validate_document_file(file_obj) -> None:
    ext = os.path.splitext(file_obj.name)[1].lower()
    if ext not in ALLOWED_DOCUMENT_EXTENSIONS:
        raise ValidationError(
            f"Unsupported document extension '{ext}'. Allowed: {', '.join(sorted(ALLOWED_DOCUMENT_EXTENSIONS))}."
        )
    max_bytes = getattr(settings, "MAX_UPLOAD_DOCUMENT_MB", 25) * 1024 * 1024
    if file_obj.size > max_bytes:
        raise ValidationError(f"Document size exceeds {getattr(settings, 'MAX_UPLOAD_DOCUMENT_MB', 25)} MB limit.")

    if ext == ".pdf":
        pos = file_obj.tell()
        header = file_obj.read(5)
        file_obj.seek(pos)
        if header != b"%PDF-":
            raise ValidationError("Uploaded PDF file does not have a valid PDF signature.")


def validate_safe_url(value: str) -> None:
    if not value:
        return
    if value.startswith("/"):
        return
    parsed = urlparse(value)
    if parsed.scheme.lower() not in {"http", "https"} or not parsed.netloc:
        raise ValidationError("URL must be an absolute http(s) URL or a relative path starting with '/'.")


def optimize_uploaded_image(file_obj, max_width: int = 1920):
    """Resize oversized images and strip EXIF metadata while preserving compatibility."""
    if not file_obj:
        return file_obj
    pos = file_obj.tell()
    try:
        image = Image.open(file_obj)
        image = ImageOps.exif_transpose(image)
        fmt = image.format or "JPEG"
        if image.width > max_width:
            ratio = max_width / float(image.width)
            new_height = int(float(image.height) * ratio)
            image = image.resize((max_width, new_height), Image.Resampling.LANCZOS)

        output = BytesIO()
        save_kwargs = {"optimize": True}
        if fmt.upper() in {"JPEG", "JPG"}:
            if image.mode in ("RGBA", "P"):
                image = image.convert("RGB")
            fmt = "JPEG"
            save_kwargs["quality"] = 85
        elif fmt.upper() == "WEBP":
            save_kwargs["quality"] = 85
        image.save(output, format=fmt, **save_kwargs)
        output.seek(0)
        return InMemoryUploadedFile(
            output,
            field_name=getattr(file_obj, "field_name", "image"),
            name=file_obj.name,
            content_type=f"image/{fmt.lower()}",
            size=output.getbuffer().nbytes,
            charset=None,
        )
    except Exception:
        file_obj.seek(pos)
        return file_obj
