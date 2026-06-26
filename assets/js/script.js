$(document).ready(function () {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.navbar-viajes').addClass('bg-navbar-solid');
        } else {
            $('.navbar-viajes').removeClass('bg-navbar-solid');
        }
    });
});