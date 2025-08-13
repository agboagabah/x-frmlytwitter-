$(document).ready(function(){
    $('.main-menu-item').click(function (e){
        e.preventDefault();
        $(this).siblings('.sub-menu').toggle();
    });
});