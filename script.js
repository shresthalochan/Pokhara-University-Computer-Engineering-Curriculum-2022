(() => {
  const input = document.getElementById("course-search");
  const cards = [...document.querySelectorAll(".semester-card")];
  const status = document.getElementById("search-status");
  const empty = document.getElementById("no-results");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLocaleLowerCase();
    let visibleCards = 0;
    let visibleSubjects = 0;
    cards.forEach(card => {
      let rowsVisible = 0;
      card.querySelectorAll("tbody tr").forEach(row => {
        const match = row.textContent.toLocaleLowerCase().includes(q);
        row.hidden = !match;
        if (match) rowsVisible++;
      });
      const show = !q || rowsVisible > 0;
      card.hidden = !show;
      if (show) { visibleCards++; visibleSubjects += rowsVisible; }
    });
    empty.hidden = visibleCards !== 0;
    status.textContent = q
      ? `Found ${visibleSubjects} matching subject(s) in ${visibleCards} semester(s).`
      : "Showing subjects from all eight semesters.";
  });
})();
