$(function () {
  function showMessage($element, message, isError) {
    $element
      .text(message)
      .toggleClass("text-danger", isError)
      .toggleClass("text-success", Boolean(message) && !isError);
  }

  function updateGenreDeleteButton() {
    $("#delete-genre").prop("disabled", $("#genre-list .genre-item.active").length === 0);
  }

  function updateMovieDeleteButton() {
    $("#delete-movies").prop("disabled", $("#movie-list tr.table-danger").length === 0);
  }

  function renumberMovies() {
    $("#movie-list tr").each(function (index) {
      $(this).children("td").first().text(index + 1);
    });
  }

  $("#genre-form").on("submit", function (event) {
    event.preventDefault();

    const genre = $("#genre-input").val().trim();
    if (!genre) {
      showMessage($("#genre-message"), "Vnesite ime žanra.", true);
      return;
    }

    const $item = $("<li>", {
      class: "list-group-item list-group-item-action genre-item",
      role: "button",
      tabindex: "0",
      "aria-pressed": "false"
    }).text(genre);

    $("#genre-list").append($item);
    $("#genre-input").val("");
    showMessage($("#genre-message"), "Žanr je dodan.", false);
  });

  $("#genre-list").on("click", ".genre-item", function () {
    $("#genre-list .genre-item")
      .removeClass("active")
      .attr("aria-pressed", "false");

    $(this)
      .addClass("active")
      .attr("aria-pressed", "true");

    updateGenreDeleteButton();
    showMessage($("#genre-message"), "", false);
  });

  $("#genre-list").on("keydown", ".genre-item", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      $(this).trigger("click");
    }
  });

  $("#delete-genre").on("click", function () {
    $("#genre-list .genre-item.active").remove();
    updateGenreDeleteButton();
    showMessage($("#genre-message"), "Izbrani žanr je izbrisan.", false);
  });

  $("#movie-form").on("submit", function (event) {
    event.preventDefault();

    const title = $("#movie-input").val().trim();
    if (!title) {
      showMessage($("#movie-message"), "Vnesite naslov filma.", true);
      return;
    }

    const $selectedGenre = $("#genre-list .genre-item.active");
    if (!$selectedGenre.length) {
      showMessage($("#movie-message"), "Pred dodajanjem filma izberite žanr.", true);
      return;
    }

    const timestamp = new Intl.DateTimeFormat("sl-SI", {
      dateStyle: "short",
      timeStyle: "medium"
    }).format(new Date());
    const $row = $("<tr>", { tabindex: "0", "aria-selected": "false" });

    [$("<td>").text($("#movie-list tr").length + 1),
      $("<td>").text(title),
      $("<td>").text($selectedGenre.text()),
      $("<td>").text(timestamp)
    ].forEach(function ($cell) {
      $row.append($cell);
    });

    $("#movie-list").append($row);
    $("#movie-input").val("");
    showMessage($("#movie-message"), "Film je dodan.", false);
  });

  $("#movie-list").on("click", "tr", function () {
    const isSelected = $(this).hasClass("table-danger");
    $(this)
      .toggleClass("table-danger danger", !isSelected)
      .attr("aria-selected", String(!isSelected));

    updateMovieDeleteButton();
    showMessage($("#movie-message"), "", false);
  });

  $("#movie-list").on("keydown", "tr", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      $(this).trigger("click");
    }
  });

  $("#delete-movies").on("click", function () {
    $("#movie-list tr.table-danger").remove();
    renumberMovies();
    updateMovieDeleteButton();
    showMessage($("#movie-message"), "Izbrani filmi so izbrisani.", false);
  });
});
