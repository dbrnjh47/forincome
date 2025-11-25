

$(".header_main_item_mobile_button, .moobile_menu_right_item_close").click(function() {
	var moobile_menu = $(".moobile_menu");

	if(moobile_menu.hasClass("activ"))
	{
		moobile_menu.removeClass("activ");
		setTimeout(() => {
			moobile_menu.fadeOut(300);
		}, "300");
		
	} else 
	{
		moobile_menu.fadeIn(300);
		setTimeout(() => {
			moobile_menu.addClass("activ");
		}, "300");
	}
});


$(".moobile_menu_main_lang_up_items").click(function() {
	var moobile_menu_main_lang_spisok = $(".moobile_menu_main_lang_spisok");
	if(!$(this).hasClass("activ"))
	{
		moobile_menu_main_lang_spisok.slideDown();
		$(this).addClass("activ");
	} else 
	{
		moobile_menu_main_lang_spisok.slideUp();
		$(this).removeClass("activ");
	}
});


$(".header_main_items_right_item_lang_block").click(function() {
	var moobile_menu_main_lang_spisok = $(".header_main_items_right_item_lang_block_main_spisok");
	if(!$(this).hasClass("activ"))
	{
		moobile_menu_main_lang_spisok.fadeIn();
		$(this).addClass("activ");
	} else 
	{
		moobile_menu_main_lang_spisok.fadeOut();
		$(this).removeClass("activ");
	}
});


$(".vivod_main_spisok_rect").click(function() {
	var spisok = $(this).closest(".vivod_main_spisok_block").find(".vivod_main_spisok_all");
	if(!$(this).hasClass("activ"))
	{
		spisok.fadeIn();
		$(this).addClass("activ");
	} else 
	{
		spisok.fadeOut();
		$(this).removeClass("activ");
	}
});

$(".faq_item").click(function() {
	var spisok = $(this).find(".faq_item_otvet");
	if(!$(this).hasClass("faq_item_open"))
	{
		spisok.fadeIn();
		$(this).addClass("faq_item_open");
	} else 
	{
		spisok.fadeOut();
		$(this).removeClass("faq_item_open");
	}
});