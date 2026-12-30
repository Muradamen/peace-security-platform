(function () {
  const slugInput = document.getElementById("id_slug");
  if (!slugInput) return;

  let generatedSlug = slugInput.value;
  let slugManuallyEdited = Boolean(slugInput.value);
  let titleSource = null;

  function slugify(value) {
    return value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/[-\s]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 200)
      .replace(/-+$/g, "");
  }

  function translationTitles() {
    return Array.from(document.querySelectorAll('input[name^="translations-"][name$="-title"]'));
  }

  function updateSlug() {
    if (slugManuallyEdited) return;
    generatedSlug = titleSource ? slugify(titleSource.value.trim()) : "";
    slugInput.value = generatedSlug;
  }

  document.addEventListener("input", function (event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;

    if (target === slugInput) {
      if (slugInput.value !== generatedSlug) slugManuallyEdited = true;
      return;
    }

    if (!/^translations-\d+-title$/.test(target.name)) return;

    if (!titleSource && target.value.trim()) {
      titleSource = target;
    } else if (titleSource === target && !target.value.trim()) {
      titleSource = translationTitles().find(function (input) {
        return input.value.trim();
      }) || null;
    }

    updateSlug();
  });
})();
