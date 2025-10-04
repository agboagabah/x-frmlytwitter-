document.addEventListener('DOMContentLoaded', function (){
    const ForYouMenu = document.getElementById('foryoumenu');
   
    ForYouMenu.classList.add('active');

    document.getElementById('foryoumenu').addEventListener('click',
         function (){
            document.getElementById('foryoumenu').classList.add('active');
            document.getElementById('followingmenu').classList.remove('active');
    });

    document.getElementById('followingmenu').addEventListener('click',
        function (){
           document.getElementById('followingmenu').classList.add('active');
           document.getElementById('foryoumenu').classList.remove('active');
   });

});

$ = '';
$(document).ready(function(){
    $('.main-menu-item').click(function (e){
        e.preventDefault();
        $(this).siblings('.sub-menu').toggle();
    });
});
