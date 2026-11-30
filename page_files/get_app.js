/* Проверка устройства, на котором открыта страница */
var isMobile = {
    Android: function () {
        return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function () {
        return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function () {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function () {
        return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function () {
        return navigator.userAgent.match(/IEMobile/i);
    },
    any: function () {
        return (
            isMobile.Android() ||
            isMobile.BlackBerry() ||
            isMobile.iOS() ||
            isMobile.Opera() ||
            isMobile.Windows());
    }
};



// Функция создания куки
function createCookie(name, value, days) {
    var expires = "", date = new Date();
    if (days) {
        date.setTime(date.getTime()+(days*86400000));
        expires = "; expires="+date.toGMTString();
    }
    document.cookie = name+"="+value+expires+"; path=/";
}


// Функция получения куки
function getCookie(name) {
    var value = "; " + document.cookie,
        parts = value.split("; " + name + "=");
    if (parts.length == 2) return parts.pop().split(";").shift();
}





$(document).ready(function() {
	// смещаем брендирование и все слои на 78px
	function GetAppBannerInit(){
		// для desktop сразу удаляем 
		if ($(window).width() > 768 ){
			$('.top_get_app_wrap').remove();
			return;			
		}
		
		// появление баннера 
		$('.top_get_app_wrap').animate({top: '+=78px'});
		
		// смещение брендирования и контента 
		// $('body.empty_branding').animate({backgroundPositionY: '+=78'});
		// $('.main_content.mt-branding').animate({marginTop: '+=78'});

		// включаем анимацию шапки только, если она на самом верху (если страница включается и шапка уже fixed - то не надо анимаций )
		// if (!$('.the_best_header').hasClass('mobile_fix')){
		// 	$('.the_best_header').animate({top: '+=78'});
		// }	
		

		// добавялем смещение в глобальный объект, т.к. баннер появился
		app.scrollObjects.mainMenuOffsetTop += 78;

		// при скролле следим за шапкой, чтобы убрать доп смещение когда надо 
		// $(window).scroll(function(){
		// 	// как только есть класс mobile_fix - убираем inline style 
		// 	// $('.the_best_header').hasClass('mobile_fix').css('top', 'unset');
		// 	if ($('.the_best_header').hasClass('mobile_fix')){
		// 		$('.the_best_header').css('top', '');	
		// 	} else {
				
		// 		if ($('.top_get_app_wrap').length > 0){
		// 			$('.the_best_header').css('top', '178px');		
		// 		}
		// 	}
		// });
	}
	

    // скачать
    $(document).on("click", ".get_app_button", function(e){
    	
    	// ставим куку на неделю 
    	createCookie("k_bannergetapp", "1", 7);

    	if (isMobile.iOS()) {
    		window.location = 'https://itunes.apple.com/ru/app/id6443678554';
    		
    	}
    	else  {
    		window.location = 'https://play.google.com/store/apps/details?id=ru.explosion.kinoteatr.kinoteatr';
    	}

    	
	});
	
    // закрыть баннер 
    $(document).on("click", ".get_app_cross", function(event){
    	
    	// ставим куку на день
    	createCookie("k_bannergetapp", "1", 1);
    	
    	// $('.top_get_app_wrap').animate({top: '-=78'});
    	// $('body.empty_branding').animate({backgroundPositionY: '-=78'});
    	// $('.header').animate({top: '-=78'}, 
    	// 	function() {
    	// 		console.log('finished: ', );
    	// 		$('.top_get_app_wrap').remove();
    	// 		$('.the_best_header').css('top', '');		
    
		// 	});
    	// $('.main_content.mt-branding').animate({marginTop: '-=78'});
    	
    	
    	// убираем смещение шапки в глоб объекте 
    	app.scrollObjects.mainMenuOffsetTop -= 78;
    	
	});
	

	GetAppBannerInit();
});
