$(".hideInputButton").click(function(e) {
    // console.log($(this).attr("src"));
    //$(this).find("img")
    if ($(this).attr("src") === "/img/login/login_glaz_unshow.svg") {
            $(this).attr("src", "/img/login/login_glaz_show.svg");
            $(this).closest("div").find("input").attr('type', 'text');
    } else {
            $(this).attr("src", "/img/login/login_glaz_unshow.svg");
            $(this).closest("div").find("input").attr('type', 'password');
    }
});