<!-- Script placé juste avant la fermeture du body -->
  <script>
    function sortTable(n) {
      var table = document.getElementById("entreprises");
      var tbody = table.querySelector("tbody");
      var rows = Array.from(tbody.querySelectorAll("tr"));
      var asc = table.getAttribute("data-sort") !== "asc";
      
      rows.sort(function(rowA, rowB) {
        var cellA = rowA.cells[n].innerText.toLowerCase();
        var cellB = rowB.cells[n].innerText.toLowerCase();
        if (cellA < cellB) return asc ? -1 : 1;
        if (cellA > cellB) return asc ? 1 : -1;
        return 0;
      });
      
      rows.forEach(row => tbody.appendChild(row));
      table.setAttribute("data-sort", asc ? "asc" : "desc");
    }
  </script>