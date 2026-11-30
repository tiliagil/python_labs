


var modal 			= document.getElementById("myModal");
// var modalWelcome 	= document.getElementById("myModalWelcome");


// скрытие модального окна по внешнему клику (по серому фону)
// window.onclick = function(event) {
//   if (event.target == modal) {
//     // modal.style.display = "none";
//   }
// }

$(window).resize(function() {

    var windowHeight = $(window).height();
    // if ( windowHeight < 516){
    // 	$('.auth-modal-footer').hide();
    // 	$('.auth-nav-pixels.mobile, button.auth-blue.next').css("position", "static");
    // } else

    if ( windowHeight < 516) {
    	// убираем блок входа через соц сети, т.к. он не влезает
    	$('.auth-modal-footer').hide();
    	$('.auth-nav-pixels.mobile, button.auth-blue.next').css("position", "static");
    } else {
    	$('.auth-nav-pixels.mobile, button.auth-blue.next').css("position", "absolute");
    }


});



// объект авторизации
var auth = {

	// сессия при регистрации
	RegistrationSessionId: "",
	ConfirmationUrl: 	window.location.protocol + "//" +window.location.hostname,
	RestorePasswordUrl: window.location.protocol + "//" +window.location.hostname,
	isMobile: false,

	// urlParams: new URLSearchParams('q=search+string&version=1&person=Eric'),
	urlParams: new URLSearchParams(window.location.search),


	authCallback: false,
	emailRecaptcha: false,
	restorePWDRecaptcha: false,

	// коэффициент домножения таймаута при след попытке
	globalTimeout: 1,




	// Чтение URL текущей страницы


	// начальные инициализации
	init : function() {

		// console.log("urlParams");
		// for (let p of auth.urlParams) {
		//   console.log(p);
		// }
		// console.log(auth.urlParams.get('Mail'));



		// вход через VK.com
		auth.loginVK();

		// проверяем не было ли ответа от VK с get запросом
		auth.loginCheckForVKReply();

		// вход через Facebook
		auth.loginFB();

		// проверяем не было ли ответа от FB с get запросом
		auth.loginCheckForFBReply();

		// вход через Google
		auth.loginGoo();

		auth.loginCheckForGooReply();


		// Проверить авторизацию для письма (двухфакторная авторизация )




		// начальные события везде
		auth.setInitActionsOnForm();

		// инициализация email при регистрации
		auth.reg_emailSubmit();


	}, // init



	goToSlide: function(slide, init_state){
		if(typeof(slide) == 'undefined') slide="auth_slide_init";

		console.log("goToSlide: " +  slide);



		// если начальный вызов - быстро включаем
		if (typeof init_state !== 'undefined'){
			// скрываем текущий слайд
			$(".auth_slide").hide();
			// включаем нужное
			$('#'+ slide).show();
		}

		// если переключение в середине - долго включаем
		if (typeof init_state == 'undefined'){
			// скрываем текущий слайд
			$(".auth_slide").slideUp(300);
			// включаем нужное
			$('#'+ slide).slideDown(300, function(){

				// Переколючаемся фокус на 1 input этого слайда
				$(this).find('input').first().focus();
			});
		}




		// если не начальный слайд, убираем выравнивание нижнего блока
		if (slide != "auth_slide_init") {
			$('.auth-modal-footer').removeClass('init');
		}
		else {
			$('.auth-modal-footer').addClass('init').show();

	    	// включаем большое окно
	    	$(".auth-modal-footer").show();
	    	$(".auth-modal-content").removeClass('short');

		}




		// console.log("display = " + $('#myModal').css("display"));
		if ($('#myModal').css("display") == "none"){
			$('#myModal').css("display", "block");
		}


		// для слайда проверки смс  включаем обратный отсчет
		if (slide == "auth_slide_phone_sms") {
			auth.sendSMSAgainCountdown($('#auth_slide_phone_sms .send_again_countdown'));
		}

		// для слайда ошибки
		if (slide == "auth_slide_common_error") {
	    	// отключить нижний блок окна
	    	if (!auth.isMobile){
		    	$(".auth-modal-footer").hide();
		    	$(".auth-modal-content").addClass('short');
	    	}
		}

		// для регистрации
		if (slide == "auth_slide_reg_email_and_pass") {
	    	// сделать большое окно
	    	$(".auth-modal-content").addClass('long');
		} else {
	    	$(".auth-modal-content").removeClass('long');
		}


		// для моб версии подтверждения регистрации -- клики на согласии
		if  (slide == 'auth_slide_alreadyregistered_mobile'){
		    if ( $(window).height() < 516) {
		    	// убираем блок входа через соц сети, т.к. он не влезает
		    	$('.auth-nav-pixels.mobile, button.auth-blue.next').css("position", "static");
		    }

		}



	}, // goToSlide


	// закрыть окно авторизации
	closeWindow: function(){
		if (auth.isMobile) $('.auth_header_action_close').trigger('click');
		else $('.auth-close').trigger('click');

	},

	// показать окно о смене системы авторизации
	showWindowWelcome: function(){
		$('.auth-modal-welcome').show();
	},


	// выставляем начальные события на кнопках/формах
	setInitActionsOnForm: function(){

		var width = (window.innerWidth > 0) ? window.innerWidth : screen.width;

		if (width < 720) auth.isMobile = true;


		// Скрытие окна по крестику -- десктоп
		$('#myModal .auth-close').click(function(){

			// $(modal_content).animate({
			// $("#myModal .auth-modal-content, #myModalWelcome .auth-modal-content-welcome").animate({
			$("#myModal .auth-modal-content").animate({
			    opacity: 0,
			    top: "-=200",
			  },
			  300,
			  function(){
				modal.style.display = "none";
				// modalWelcome.style.display = "none";
				// возвращаем начальные значения
				$(this).css({"opacity": 1, "top": "50%"});
			  }
			);
			// modal.style.display = "none";
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "close",
			  eventLabel: ""
			});

		});





		// скрытие окна в моб версии
		$('.auth_header_action_close').click(function(){
			$(modal).animate({
			    left: "+=100%",
			  },
			  300,
			  function(){
				modal.style.display = "none";
				// возвращаем начальные значения
				$(this).css({"opacity": 1,  "left": "0%"});
			  });

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "close",
			  eventLabel: ""
			});


		});



		// события:  Начальный экран
		$('#auth_by_phone').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "click",
			  eventLabel: "mobile"
			});

			auth.goToSlide('auth_slide_phone');
		});

		$('#auth_by_email').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "click",
			  eventLabel: "mail"
			});
			auth.goToSlide('auth_slide_email');
			if(typeof(grecaptcha) != 'undefined') {
				if(auth.emailRecaptcha === false) {
					auth.emailRecaptcha = grecaptcha.enterprise.render('auth-email-recaptcha');
				} else {
					grecaptcha.enterprise.reset(auth.emailRecaptcha);
				}
			}
		});

		// кнопка регистрации на главном
		$('#auth_slide_init .auth_header_action, #auth_slide_init .auth-modal-register_mob').click(function(){

			$(".auth-modal-footer").hide();
			auth.goToSlide('auth_slide_reg_by_phone');

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "click",
			  eventLabel: "widgetRegistr"
			});


			// auth.goToSlide('auth_slide_reg_email_and_pass');
			// auth.goToSlide('auth_slide_alreadyregistered_mobile');

		});


		// введите новый пароль
		// кнопка  назад
		$('#auth_slide_restore_pass_new_pass .auth_header_action, #auth_slide_restore_pass_new_pass .auth-back').click(function(){

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "recovery",
			  eventAction: "back",
			  eventLabel: "changePass"
			});
			auth.goToSlide();
		});

		// пароль успешно изменен
		// кнопка назад
		$('#auth_slide_restore_pass_success .auth_header_action, #auth_slide_restore_pass_success .auth-back').click(function(){

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "recovery",
			  eventAction: "back",
			  eventLabel: "changeSuccess"
			});

			auth.goToSlide();
		});


		// события: Вход по телефону
		$('#auth_slide_phone .auth_header_action, #auth_slide_phone .auth-back').click(function(){auth.goToSlide()}); // кнопка назад
		$('#auth_slide_phone .auth_login_by_phone').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "send",
			  eventLabel: "mobile"
			});

			auth.goToSlide('auth_slide_phone_sms');
			auth.login_by_phone_init();
		}) ;


		// Вход по email
		auth.login_by_email_init(); //
		$('#auth-not-remember-pass-link').click(function(){
			auth.goToSlide('auth_slide_restore_pass');
			if(typeof(grecaptcha) != 'undefined') {
				if( auth.restorePWDRecaptcha === false ) {
					auth.restorePWDRecaptcha = grecaptcha.enterprise.render('auth-email-restore');
				} else {
					grecaptcha.enterprise.reset(auth.restorePWDRecaptcha);
				}

			}
		}); //





		// Вход по смс
		$('#auth_slide_phone_sms .auth_header_action, #auth_slide_phone_sms .auth-back').click(function(){auth.goToSlide('auth_slide_phone')}); // кнопка назад


		// Вход по email
		$('#auth_slide_email .auth_header_action, #auth_slide_email .auth-back').click(function(){auth.goToSlide()}); // кнопка назад
		$('#auth_slide_restore_pass .auth_header_action, #auth_slide_restore_pass .auth-back').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "recovery",
			  eventAction: "back",
			  eventLabel: "dischargePass"
			});
			auth.goToSlide('auth_slide_email');
		}); // кнопка назад

		// письмо с паролем отправлено
		$('button.auth_ok_close').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "open",
			  eventLabel: "sendEmail"
			});
			auth.closeWindow();
		}); // кнопка закрыть окно

		// закрыть и перейти в ЛК
		$('#auth_ok_redirect_to_account').click(function(){

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "recovery",
			  eventAction: "click",
			  eventLabel: "changeSuccessEntrance"
			});

			auth.closeWindow();
			window.location.href="/bonus/";
		}); // кнопка закрыть окно




		// регистрация получить код
		$('#auth_slide_reg_by_phone .auth_header_action, #auth_slide_reg_by_phone .auth-back').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "back",
			  eventLabel: "sendCode"
			});
			auth.goToSlide();
		}); // кнопка назад


		$('#auth_reg_check_sms').click(function(){
			$(this).hide();
			$('#auth-reg-enter-sms-code').show();
		});

		// регистрация - ввод email и пароля
		// кнопка назад
		$('#auth_slide_reg_email_and_pass .auth_header_action').click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "registr",
			  eventAction: "back",
			  eventLabel: "userData"
			});
			auth.goToSlide('auth_slide_reg_by_phone');
		});


		// моб версия -- клики на согласие
		$('#auth_slide_alreadyregistered_mobile .auth-back').click(function(){auth.goToSlide('auth_slide_reg_email_and_pass')}); // кнопка назад


		// пароль изменен
		$('#auth_ok_redirect_to_account').click(function(){auth.goToSlide()});


		// окно о смене пароля
		$('#auth-back-to-init').click(function(){
			auth.goToSlide();
			// включить нижний блок окна
			$(".auth-modal-footer").show();
		}); // кнопка назад



		// стереть поле по clear
		$('.auth-icon-clear').click(function(){
			$(this).prev("input").prop("value", "") ;
		});


		// открыть пароль по глазику
		$('.auth-eye').click(function(){

			// меняем тип поля
			if ($(this).prev("input").prop("type") == "password")
				$(this).prev("input").prop("type","text");
			else
				$(this).prev("input").prop("type","password");

			// меняем вид глаза
			$(this).toggleClass('closed');;

		});

		// проверка корректности email
		$('#login_email, #input_reg_email').blur(function(){
			// console.log("blur");
			// console.log($(this).val());
			if (validateEmail($(this).val())){
				// console.log("validated");
				$(this).siblings(".auth-icon-clear").hide();
				$(this).siblings('.auth-email-ok').show();
				$(this).removeClass('error');
			} else {
				$(this).addClass('error');
			}
		});



		// // Welcome окно - восстановить пароль
		// $('#auth_welcome_restore_pass').click(function(){

		// 	window.dataLayer.push({
		// 	  event: "trackEvent",
		// 	  eventCategory: "recovery",
		// 	  eventAction: "click",
		// 	  eventLabel: "recoveryPass"
		// 	});

		// 	// Закрываем основное окно
		// 	$("#myModalWelcome .auth-modal-content-welcome").animate({
		// 	    opacity: 0,
		// 	    top: "-=200",
		// 	  },
		// 	  300,
		// 	  function(){
		// 		modalWelcome.style.display = "none";
		// 		// возвращаем начальные значения
		// 		$(this).css({"opacity": 1, "top": "50%"});

		// 		// Включаем окно восстановления пароля
		// 		auth.goToSlide('auth_slide_restore_pass');
		// 	  }
		// 	);
		// });



		// Welcome окно -- закрыть всплывашку
		// $('#myModalWelcome .auth-close').click(function(){

		// 	window.dataLayer.push({
		// 	  event: "trackEvent",
		// 	  eventCategory: "recovery",
		// 	  eventAction: "close",
		// 	  eventLabel: "recoveryPass"
		// 	});


		// 	// Закрываем основное окно
		// 	$("#myModalWelcome .auth-modal-content-welcome").animate({opacity: 0, top: "-=200"},  300,
		// 	  function(){
		// 		modalWelcome.style.display = "none";
		// 		// возвращаем начальные значения
		// 		$(this).css({"opacity": 1, "top": "50%"});

		// 		// Включаем окно восстановления пароля
		// 		auth.goToSlide();
		// 	  }
		// 	);
		// });




		// смена галки запомнить меня
		$('.auth-remember-me div.checked, .auth-remember-me .message, .checkbox .tick, .checkbox .message ').click(function(){

			console.log("clicked on message");
			var this_img = $(this).parent('div').find('div.tick');
			this_img.removeClass('error');
			$(this).parents('.checkbox').find('.message').removeClass("error");
			this_img.toggleClass('checked');
		});




		// Маска на тел номер
		if ($('#login_phone').length){
			$('#login_phone, #auth_login_phone_submit, #auth_reg_phone_input').mask('+7 (000) 000-00-00');
		}


		if ($('#auth_sms_code').length){
			$('#auth_sms_code, #auth_reg-sms_code').mask('0000');
		}

		auth.createCookie("k_timeId", "169384904");



	}, // setInitActionsOnForm


	// отлючение пользователя
	logoutUser: function(redirectflag){
		var obj = { SessionId: getCookie("k_sessionId") };

		$.ajax({
			method: "POST",
			data: obj,
			url: "/bonus/logout/",
			dataType: "json"
		}).done(function (data) {
			auth.createCookie("k_sessionId", "");
			if (redirectflag != "noreload")
				window.location.href = "/";
		});




	}, // logoutUser




	// начальное окно регистрации
	reg_init : function() {

		// console.log("Registration  init");

		// реакция на нажатие enter
		$("#auth_reg_phone_input").keypress(function (e) {
			if (e.which == 13) {
				console.log('press enter');
				$("#reg_phone_button_submit").trigger('click');
			}
		});



		$(".change_number").click(function(){


			// включаем и гасим поля после правильного ввода номера

			$('#auth_slide_reg_by_phone .auth-modal-enter>.auth_header').show();
			$('#auth_slide_reg_by_phone .enter_sms_code_block').hide();
			$('#auth_slide_reg_by_phone .auth-modal-enter>.auth_header.error').hide();


			$('#auth_slide_reg_by_phone .auth-modal-enter .enter_4digit_phrase').hide();
			$('#auth_slide_reg_by_phone .auth-modal-enter .redirect_send_sms_code').hide();
			$('#auth_slide_reg_by_phone .auth-repeat-template.registration').hide();
			$('#auth_slide_reg_by_phone .send_again_countdown').hide();
			$('#reg_phone_sms_submit').hide();
			$('#auth_reg-sms_code').hide();



			// гасим ввод телефона и включаем ввод кода
			$('#auth_reg_phone_input').show();
			$('#auth_reg_phone_code').hide();


			// скрыть/показать кнопки
			$('#reg_phone_button_submit').show();
			$('#reg_phone_code_submit').hide();

		});



		$("#reg_phone_sms_submit, #reg_phone_code_submit").click(function(){

			var arrPhone = $("#auth_reg_phone_input").val().match(/\d+/g);
			arrPhone.splice(0,1); // удаляем первую 7

			var localCode = $("#auth_reg-sms_code").val();

			// если включено поле ввод кода звонка - принимаем его за код
			if ($("#auth_reg_phone_code").is(":visible")){
				localCode = $('#auth_reg_phone_code').val();
			}

			var obj = {
					"method": "ConfirmPhone",
					"params": {
						"Phone": 	arrPhone.join(''),
						"SmsCode": 	localCode,
					}
			};

			console.log('ConfirmPhone ajax: ', obj );

			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

				console.log('ConfirmPhone reply: ', data );


				window.dataLayer.push({
				  event: "trackEvent",
				  eventCategory: "registr",
				  eventAction: "send",
				  eventLabel: "confirmCode"
				});



			    if(data.error) {
			    	$("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message").show();
			    	ErrorFromCRM(data.error.message, $("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message"));
			    } else {
			    	auth.RegistrationSessionId = data.result.RegistrationSessionId;
			    	ClearErrors("SMS код верный");
			    	$("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message").hide();
			    	// переходим на ввод email и паролей
			    	auth.goToSlide('auth_slide_reg_email_and_pass');

			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});
		});





		// клик на переход на ввод смс кода
		$(document).on("click", ".redirect_send_sms_code_link, .auth-repeat-template.registration", function(event){

			// Сюда добавить отправку СМС кода на указанный номер:






			event.preventDefault();
			// скрываем лишние блоки
			$('#auth_slide_reg_by_phone .auth-modal-enter .enter_4digit_phrase').hide();
			$('#auth_slide_reg_by_phone .auth-modal-enter .redirect_send_sms_code').hide();
			$('#auth_slide_reg_by_phone .auth-repeat-template.registration').hide();
			$('#reg_phone_button_submit').hide();
			$('#auth_reg_phone_input').hide();
			$('#reg_phone_code_submit').hide();
			$('#auth_reg_phone_code').hide();




			// показываем блоки
			$('#auth_slide_reg_by_phone .auth-modal-enter .enter_sms_code_block').show();
			$('#auth_slide_reg_by_phone .auth-modal-enter .send_again_countdown').show();
			$('#auth-reg-enter-sms-code').show();

			$('#reg_phone_sms_submit').show();


			var arrPhone = $("#auth_reg_phone_input").val().match(/\d+/g);
			arrPhone.splice(0,1); // удаляем первую 7


			// отправляем СМС с кодом

			// Старый код, с обфускацией

			var xFunc = function(x){if(x) return $("#login_email").val(); return arrPhone.join('');};
			var dx = xFunc;

			// $("#auth_reg_phone_input").removeClass('error').text("Регистрация");



			var obj = {
					"method": "SendSMSToConfirmPhone",
					"params": {
						"Phone": arrPhone.join(''),
					}
			};

			console.log('SendSMSToConfirmPhone ajax: ', obj);

			var ajaxParams = {
			    method: "POST",
			    data: JSON.stringify(obj),
			    dataType: "json",
				timeout: 15000
			};
			var s = function(u1,u2,u3,u4,u5){return (u1.length*u2 + u3.length-u2+u4)+(u5%u4)};
			ajaxParams.url = '/_fv/';
			$.ajax(ajaxParams)
			.then(function(xdata){
				setTimeout(function(){
					obj.params.Token = xdata.f ? xdata.f : '';
					obj.params.D1 = s(xFunc(false), xdata.tm ? xdata.tm : 0, dx(false), xdata.ti ? xdata.ti : 0 , xdata.tl ? xdata.tl : 0);

					$.ajax({
						method: "POST",
						data: JSON.stringify(obj),
						url: "https://kinoteatr.ru/cgi-bin/api.pl",
						dataType: "json"
					}).done(function (data) {

						console.log('SendSMSToConfirmPhone reply: ', data);

						if(data.error){
							ErrorFromCRM(data.error.message, "#auth_slide_reg_by_phone .auth-modal-enter .auth_header");
							$("#auth_reg_phone_input").addClass('error');
						}
						else{



							ClearErrors("SMS отправлено");
							$("#auth_reg_phone_input").removeClass('error');
							$("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message").addClass('green').text("Код отправлен в SMS");
							$("#auth_reg-sms_code").val('');


							// блок обратный отсчет
							$("#auth_slide_reg_by_phone .send_again_countdown").show();
							auth.sendNewSMSAgainCountdown();

							// блок отправить повторно
							$("#auth_slide_reg_by_phone .auth-repeat-template.registration").hide();


							$("#reg_phone_button_submit").hide();

							window.dataLayer.push({
							event: "trackEvent",
							eventCategory: "registr",
							eventAction: "send",
							eventLabel: "sendCode"
							});


							auth.smsCode();
						}

					}).fail(function () {
						alert("Ошибка:  нет ответа от сервера");
					});
				}, 1000);
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});




			return;
		});

		$(document).on("click", "#reg_phone_button_submit", function(){

			var arrPhone = $("#auth_reg_phone_input").val().match(/\d+/g);
			arrPhone.splice(0,1); // удаляем первую 7
			console.log("arrPhone len = " + arrPhone.join('').length);
			if (arrPhone.join('').length != 10){
		    	ErrorFromCRM("Неверный формат номера", "#auth_slide_reg_by_phone .auth-modal-enter .auth_header");
		    	$("#auth_reg_phone_input").addClass('error');
				return;
			}

			// скурываем ошибку
			$("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.error").text('').hide();



			// включаем и гасим поля после правильного ввода номера

			$('#auth_slide_reg_by_phone .auth-modal-enter>.auth_header').hide();
			$('#auth_slide_reg_by_phone .auth-modal-enter .enter_4digit_phrase').show();
			$('#auth_slide_reg_by_phone .auth-modal-enter .redirect_send_sms_code').show();



			// гасим ввод телефона и включаем ввод кода
			$('#auth_reg_phone_input').hide();
			$('#auth_reg_phone_code').show();


			// скрыть/показать кнопки
			$('#reg_phone_button_submit').hide();
			$('#reg_phone_code_submit').show();






			var $thisButton = $("#reg_phone_button_submit");
			// убираем из тел всё кроме цифр
			// var tmpPhoneNum =  arrPhone;
			$('.already_calling span').text($("#auth_reg_phone_input").val());
			$('.enter_sms_code_block span').text($("#auth_reg_phone_input").val());





			// новый кусок через звонок
			var xFunc = function(x){if(x) return $("#login_email").val(); return arrPhone.join('');};
			var dx = xFunc;

			var obj = {
					"method": "SendCallCodeToConfirmPhone",
					"params": {
						"Phone": arrPhone.join(''),
					}
			};

			console.log('SendCallCodeToConfirmPhone request: ', obj);

			var ajaxParams = {
			    method: "POST",
			    data: JSON.stringify(obj),
			    dataType: "json",
				timeout: 15000
			};
			var s = function(u1,u2,u3,u4,u5){return (u1.length*u2 + u3.length-u2+u4)+(u5%u4)};
			ajaxParams.url = '/_fv/';
			$.ajax(ajaxParams)
			.then(function(xdata){
				setTimeout(function(){
					obj.params.Token = xdata.f ? xdata.f : '';
					obj.params.D1 = s(xFunc(false), xdata.tm ? xdata.tm : 0, dx(false), xdata.ti ? xdata.ti : 0 , xdata.tl ? xdata.tl : 0);

					$.ajax({
						method: "POST",
						data: JSON.stringify(obj),
						url: "https://kinoteatr.ru/cgi-bin/api.pl",
						dataType: "json"
					}).done(function (data) {

						console.log('SendCallCodeToConfirmPhone reply: ', data);

						if(data.error){
							$("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.error").show();
							ErrorFromCRM(data.error.message, "#auth_slide_reg_by_phone .auth-modal-enter .auth_header.error");
							return;
						}
						else{
							ClearErrors("SMS отправлено");
							$("#auth_reg_phone_input").removeClass('error');
							// $("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message").addClass('green').text("Код отправлен в SMS");

							// блок обратный отсчет
							// $("#auth_slide_reg_by_phone .send_again_countdown").show();
							// auth.sendSMSAgainCountdown($thisButton.siblings('.send_again_countdown'));

							// блок отправить повторно
							$("#auth_slide_reg_by_phone .auth-repeat-template").hide();
							$("#reg_phone_button_submit").hide();

						}

					}).fail(function () {
						alert("Ошибка:  нет ответа от сервера");
					});

				},1000);
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});


// 			$.ajax({
// 				method: "POST",
// 				data: JSON.stringify(obj),
// 				url: "https://kinoteatr.ru/cgi-bin/api.pl",
// 				dataType: "json"
// 			}).done(function (data) {
//
// 				console.log('SendCallCodeToConfirmPhone reply: ', data);
//
// 				if(data.error){
// 					ErrorFromCRM(data.error.message, "#auth_slide_reg_by_phone .auth-modal-enter .auth_header");
// 					$("#auth_reg_phone_input").addClass('error');
// 				}
// 				else{
// 					ClearErrors("SMS отправлено");
// 					$("#auth_reg_phone_input").removeClass('error');
// 					// $("#auth_slide_reg_by_phone .auth-modal-enter .auth_header.sms_message").addClass('green').text("Код отправлен в SMS");
//
// 					// блок обратный отсчет
// 					// $("#auth_slide_reg_by_phone .send_again_countdown").show();
// 					// auth.sendSMSAgainCountdown($thisButton.siblings('.send_again_countdown'));
//
// 					// блок отправить повторно
// 					$("#auth_slide_reg_by_phone .auth-repeat-template").hide();
// 					$("#reg_phone_button_submit").hide();
//
// 				}
//
// 			}).fail(function () {
// 				alert("Ошибка:  нет ответа от сервера");
// 			});


			return;











		});

	}, // init : function()


	//  проверка SMS кода по номеру телефона
	smsCode: function(){

		// console.log("smsCode init");


		$("#auth-reg-enter-sms-code, #auth_slide_reg_by_phone .auth-repeat-send,  #reg_phone_sms_submit").show();
		$('#auth_reg-sms_code').focus();



		// реакция на нажатие enter
		$("#auth_reg-sms_code").keypress(function (e) {
			if (e.which == 13) {
				$("#reg_phone_sms_submit").trigger('click');
			}
		});



	}, // smsCode: function(){


	//  отправка на указанный email письма с кодом (провека email)
	reg_emailSubmit: function(){
		// console.log("Reg_emailSubmit init");


		// реакция на нажатие enter
		$("#input_reg_email").keypress(function (e) {
			if (e.which == 13) {
				$("#reg_email_button_submit").trigger('click');
				$("#input_reg_pass1").focus();
			}
		});

		$("#input_reg_pass1").keypress(function (e) {
			if (e.which == 13) {
				$("#reg_email_button_submit").trigger('click');
				$("#input_reg_pass2").focus();
			}
		});

		$("#input_reg_pass2").keypress(function (e) {
			if (e.which == 13) {
				$("#reg_email_button_submit").trigger('click');
			}
		});



		// клик на паролях
		$("#reg_email_button_submit, #reg_email_button_submit_mobile").click(function(){

			$("#reg_email_button_submit").prop('disabled', false)

			console.log("Reg_emailSubmit working");

			// проверка email идет в другом месте

			if ($('#input_reg_pass1').val() != $('#input_reg_pass2').val() ){
		    	ErrorFromCRM("Введенные пароли не совпадают", "#auth_slide_reg_email_and_pass .auth-modal-enter .auth_header");
		    	$("#reg_email_button_submit").prop('disabled', false)
				return;
			}

			if ($('#input_reg_pass1').val() == "" ){
		    	ErrorFromCRM("Вы не ввели новый пароль", "#auth_slide_reg_email_and_pass .auth-modal-enter .auth_header");
		    	$("#reg_email_button_submit").prop('disabled', false)
				return;
			}

			// Если не нажата галка с согласием
			if (!auth.isMobile){
				if (!$('#allow-use-data').hasClass('checked')){
					$('#allow-use-data').addClass('error');
					$('#allow-use-data_text').addClass('error');

					$("#reg_email_button_submit").prop('disabled', false)
					return;
				}
			}

			var allowSendSpam = true;

			if (!auth.isMobile){
				allowSendSpam = $('#allow-send-spam').hasClass('checked');
			} else {
				allowSendSpam = $('#allow-send-spam_mob').hasClass('checked');
			}

			var obj = {
					"method": "SendLetterToConfirmMail",
					"params": {
						"RegistrationSessionId": auth.RegistrationSessionId,
						"ConfirmationUrl"	: 		 auth.ConfirmationUrl,
						"Mail"				: $("#input_reg_email").val(),
						"Password"			: $("#input_reg_pass1").val(),
						// флаг подписки на рассылку
						"FlagSubscription"	: allowSendSpam,
					}
			};

			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    window.dataLayer.push({
			      event: "trackEvent",
			      eventCategory: "registr",
			      eventAction: "send",
			      eventLabel: "userData"
			    });



			    if(data.error) {
			    	ErrorFromCRM(data.error.message, $("#auth_slide_reg_email_and_pass .auth-modal-enter .auth_header"));
			    	$("#reg_email_button_submit").prop('disabled', false)
			    } else {
			    	ClearErrors("Вам отправлено письмо, проверьте почту");

			    	// для десктоп
			    	if (!auth.isMobile){
				    	auth.goToSlide('auth_slide_restore_pass_sent');

				    	window.dataLayer.push({
				    		event: "trackEvent",
				    		eventCategory: "recovery",
				    		eventAction: "open",
				    		eventLabel: "sendEmail"
				    	});

				    	// отключить нижний блок окна
				    	$(".auth-modal-footer").hide();
				    	$(".auth-modal-content").addClass('short');
				    }
				    // для mobile
				    else {
				    	auth.goToSlide('auth_slide_alreadyregistered_mobile');
				    }

			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});
		});

		$('#reg_agreement_mobile').click(function(){

			// если не нажата галка
			if (!$('#allow-use-data_mob').hasClass('checked')){
				$('#allow-use-data_mob').addClass('error');
				$('#allow-use-data_text_mob').addClass('error');
				return;
			}  else {
		    	auth.goToSlide('auth_slide_welcometookko_mobile');
		    	// отключить нижний блок окна
		    	// $(".auth-modal-footer").hide();
		    	// $(".auth-modal-content").addClass('short');
			}

		});




	}, // emailSubmit: function(){


	// подтверждение почты при регистрации. Прямой переход из письма
	CheckForEmailConfirmation: function(){
		//  если есть в GET запросе параметры - делаем запрос к ядру
		if (
				(auth.urlParams.get('RegistrationSessionId')  && auth.urlParams.get('ConfirmMailCode') ) ||
				(auth.urlParams.get('registrationsessionid')  && auth.urlParams.get('confirmmailcode') )
			){

			console.log("CheckForEmailConfirmation init");

			var obj = {
					"method": "ConfirmMailAndRegistration",
					"params": {
						"RegistrationSessionId"	: auth.urlParams.get('RegistrationSessionId') ? auth.urlParams.get('RegistrationSessionId') : auth.urlParams.get('registrationsessionid') ,
						"ConfirmMailCode"		: auth.urlParams.get('ConfirmMailCode') ? auth.urlParams.get('ConfirmMailCode') : auth.urlParams.get('confirmmailcode'),
					}
			};

			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    if(data.error) {

			    	auth.goToSlide('auth_slide_restore_pass_bad_link');
					ErrorFromCRM(data.error.message, $("#auth_slide_restore_pass_bad_link .auth-modal-enter .auth_header"));
			    	// отключить нижний блок окна
			    	$(".auth-modal-footer").hide();
			    	$(".auth-modal-content").addClass('short');

			    } else {

			    	ClearErrors(data.result.message);
			    	// Сохраняем сессию в куке
			    	auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
			    	auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
			    	auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);

			    	auth.goToSlide('auth_slide_reg_email_success');
			    	$("#auth_slide_reg_email_success .auth-modal-enter .auth_header.email").text(data.result.Mail);
			    	if(typeof(dataLayer) != 'undefined'){
						window.dataLayer.push({
							event: "trackEvent",
							eventCategory: "open",
							eventAction: "bonus",
							eventLabel: "confirmEmail"
						});
					}
			    	// отключить нижний блок окна
			    	$(".auth-modal-footer").hide();
			    	$(".auth-modal-content").addClass('short');
			    	auth.CheckAuth();

			    	// вызов метода перерисовки меню
			    	app.auth.init_user_block(auth.getUserDetails());


			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});

		} // if



	}, // CheckForEmailConfirmation: function()

	//  начальное окно: вход по телефону и смс
	login_by_phone_init : function() {

		// console.log("Login by phone init");

		// реакция на нажатие enter
		$("#login_phone").keypress(function (e) {
			if (e.which == 13) {
				console.log('press enter');
				$("#auth_login_by_phone").trigger('click');
			}
		});


		// Нажатие на отправку смс
		$("#auth_login_by_phone").click(function(){

			$(this).prop('disabled', true);

			// убираем из тел всё кроме цифр
			var arrPhone = $("#login_phone").val().match(/\d+/g);
			arrPhone.splice(0,1); // удаляем первую 7
			// console.log("arrPhone = " + arrPhone.join(''));

			var obj = {
					// "method": "SendSMSToUserLogin",
					// метод заменен из-за спама в СМС
					"method": "SendLetterWithCodeToUserLogin",
					"params": {
						"Phone": arrPhone.join(''),
					}
			};


			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    console.log(data);

			    if(data.error) {
			    	ErrorFromCRM(data.error.message, "#auth_slide_phone .auth-modal-enter .auth_header");
			    	$("#login_phone").addClass('error');
			    	setTimeout(function(){$("#auth_login_by_phone").prop('disabled', false);}, 1000);
			    }
			    else{
			    	ClearErrors("Смс отправлен на телефон");

			    	// переключаем слайд на проверку по смс
			    	auth.goToSlide('auth_slide_phone_sms');


			    	$('#auth_login_phone_submit').val($("#login_phone").val());
			    	auth.login_by_phone_sms_check();

			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});
		});

	}, // login_by_phone_init : function()


	// отправить смс повторно
	sendSMSAgainCountdown: function(obj){

		console.log('sendSMSAgainCountdown with: ', obj);

		// Включаем обратный отсчет времени на повторную отправку
		var timeout = 60 * auth.globalTimeout;
		auth.globalTimeout++;
		function changeSMSTimout(){
			timeout--;

			$(obj).find('p').text('Отправить повторно через ' + timeout + ' секунд').show();
			if (timeout > 0 ) {setTimeout(changeSMSTimout, 1000);	}
			else {
				// клонируем блок отправить повторно
				var send_again = $('.auth-repeat-template').clone();
				$(obj).find("p").hide();
				$(obj).append(send_again.show());
			}
		}

		// удаляем старые блоки, если были
		$(obj).find('.auth-repeat-template').remove();

		setTimeout(changeSMSTimout, 1000);

	}, // sendSMSAgainCountdown

	sendNewSMSAgainCountdown: function(){

		console.log('sendNewSMSAgainCountdown ');

		// Включаем обратный отсчет времени на повторную отправку
		var timeout = 60 * auth.globalTimeout;

		// auth.globalTimeout++;

		function changeSMSTimout(){
			timeout--;

			$('.send_sms_code_again span').text(timeout);
			if (timeout > 0 ) {setTimeout(changeSMSTimout, 1000);	}
			else {
				// блок обратный отсчет
				$("#auth_slide_reg_by_phone .send_again_countdown").hide();
				$('.send_sms_code_again span').text(60);

				// блок отправить повторно
				$("#auth_slide_reg_by_phone .auth-repeat-template.registration").show();
			}
		}

		// удаляем старые блоки, если были
		// $(obj).find('.auth-repeat-template').remove();

		setTimeout(changeSMSTimout, 0);

	}, // sendSMSAgainCountdown



	// восстановить счетчик обратного отсчета
	restoreSendAgain: function(){
		$("#auth_login_by_phone").trigger('click');

		// включаем блок обратного отсчета
		auth.sendSMSAgainCountdown($(this).parent('.send_again_countdown'));
	}, // restoreSendAgain




	//   проверка по смс (и телефону)
	login_by_phone_sms_check : function() {

		// console.log("Login by phone sms init");

		// реакция на нажатие enter
		$("#auth_sms_code").keypress(function (e) {
			if (e.which == 13) {
				$("#auth_submit_by_sms").trigger('click');
			}
		});


		// проверка смс
		$("#auth_submit_by_sms").click(function(){

			console.log("Login by phone sms ajax request");

			$(this).prop('disabled', true);

			// убираем из тел всё кроме цифр
			var arrPhone = $("#auth_login_phone_submit").val().match(/\d+/g);
			arrPhone.splice(0,1); // удаляем первую 7
			// console.log("arrPhone = " + arrPhone.join(''));

			var obj = {
					"method": "SMSUserLogin",
					"params": {
						"Phone": arrPhone.join(''),
						"SmsCode": $("#auth_sms_code").val(),
					}
			};


			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    console.log(data);

			    if(data.error){
			    	ErrorFromCRM(data.error.message, "#auth_slide_phone_sms .auth-modal-enter .auth_header");
			    	setTimeout(function(){$("#auth_submit_by_sms").prop("disabled", false);}, 1000);
			    	$("#auth_sms_code").addClass('error');
			    }
			    else{

			    	// авторизуем и закрываем
			    	ClearErrors("Авторизация успешна");
			    	auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
			    	auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
			    	auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);

			    	auth.CheckAuth();
			    	auth.closeWindow();

			    	// если авторизация в vipplay - не уходим
			    	if (/\/kinoteka\//.test(location.href)){
			    		location.reload();
			    		return;
			    	}


			    	window.location.href = "/bonus/";

			    	// вызов метода перерисовки меню
			    	// app.auth.init_user_block(auth.getUserDetails());


			    }


			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});
		});

	}, // login_by_phone_sms_check : function()




	//  начальное окно: вход по email и паролю

	login_by_email_init : function() {

		// console.log("Login by email init");



		// реакция на нажатие enter
		$("#login_email").keypress(function (e) {
			if (e.which == 13) {
				$("#login_password").focus();
			}
		});
		$("#login_password").keypress(function (e) {
			if (e.which == 13) {
				$("#auth_submit_by_email").trigger('click');
			}
		});



		$("#auth_submit_by_email").click(function(event){
	    	event.preventDefault();

	    	$("#auth_submit_by_email").prop('disabled', true);

			// Типа хакерам "срем" в мозги
			var xFunc = function(x){if(x) return $("#login_email").val(); return $("#login_password").val();};
			var dx = xFunc;

			var obj = {
					method: "UserLogin",
					params: {
						Login: dx(true), // $("#login_email").val();
						Password: dx(false), // $("#login_password").val();
					},
					id: 105
			};
			if(typeof(grecaptcha) != 'undefined') obj.params.Token2 = grecaptcha.enterprise.getResponse(auth.emailRecaptcha);

			// console.log("TEST ME");
			// return;
			var ajaxParams = {
			    method: "POST",
			    data: JSON.stringify(obj),
			    dataType: "json",
				timeout: 15000
			};
			var s = function(u1,u2,u3,u4,u5){return (u1.length*u2 + u3.length-u2+u4)+(u5%u4)};
			ajaxParams.url = '/_fv/';
			$.ajax(ajaxParams)
			.then(function(xdata){
				setTimeout(function(){
					obj.params.Token = xdata.f ? xdata.f : '';
					obj.params.D1 = s(xFunc(true), xdata.tm ? xdata.tm : 0, dx(false), xdata.ti ? xdata.ti : 0 , xdata.tl ? xdata.tl : 0);
					$.ajax({
						method: "POST",
						data: JSON.stringify(obj),
						url: "/cgi-bin/auth.pl",
						dataType: "json"
					}).done(function (data) {
						window.dataLayer.push({
							event: "trackEvent",
							eventCategory: "entrance",
							eventAction: "send",
							eventLabel: "mail"
						});


// 						console.log(data);

						if(data.error){
							ErrorFromCRM(data.error.message, "#auth_slide_email .auth-modal-enter .auth_header");
							$("#login_email, #login_password").addClass('error');
							setTimeout(function(){
								$("#auth_submit_by_email").prop('disabled', false);
								grecaptcha.enterprise.reset(auth.emailRecaptcha);

							}, 1000);

						}
						else{

							// авторизуем и закрываем
							ClearErrors("Авторизация успешна");

							var days = 0;
							// Если галка поставлена
							if ($("#auth_slide_email .auth-remember-me div.tick").hasClass('checked')){
								days = 365;
							}
							auth.createCookie("k_sessionId", 	data.result.SessionId, days);
							auth.createCookie("k_sessionMail", 	data.result.Mail, days);
							auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);
							// Если не до конца прогшли авторизацию, ждем подтверждения через почту, а пока не даем зайти в ЛК
							if (data.result.message != "Вы успешно авторизовались!"){
								console.log('*** Incomplete auth', );
								auth.createCookie("k_sessionAuth", "incomplete", 365);
							}

							auth.CheckAuth();
							auth.closeWindow();
							// console.log("auth successful!");

							// если авторизация в vipplay - не уходим
							if (/\/kinoteka\//.test(location.href)){
								location.reload();
								return;
							}

							window.location.href = "/bonus/";


							// вызов метода перерисовки меню
							// app.auth.init_user_block(auth.getUserDetails());



						}
					}).fail(function () {
						alert("Ошибка:  нет ответа от сервера");
					});
				}, 1000);
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});
		});

	}, // login_by_email_init : function()



	// востановить пароль - начало
	restorePassword : function() {

		// console.log("Restorepassword init");

		// реакция на нажатие enter
		$("#input_restore_email").keypress(function (e) {
			if (e.which == 13) {
				$("#restore_password_button_submit").trigger('click');
			}
		});


		$("#restore_password_button_submit").click(function(){

			console.log("restore_password_button_submit clicked");

	    	$("#restore_password_button_submit").prop('disabled', true);


			var obj = {
					"method": "SendLetterToRestorePassword",
					"params": {
						"Mail"				: $("#input_restore_email").val(),
						"RestorePasswordUrl": auth.RestorePasswordUrl,
					},
					id: 5438217
			};

			if(typeof(grecaptcha) != 'undefined') obj.params.Token2 = grecaptcha.enterprise.getResponse(auth.restorePWDRecaptcha);


			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "/cgi-bin/auth.pl",
			    dataType: "json"
			}).done(function (data) {

			    window.dataLayer.push({
			      event: "trackEvent",
			      eventCategory: "recovery",
			      eventAction: "send",
			      eventLabel: "dischargePass"
			    });


			    console.log(data);

			    if(data.error){
			    	ErrorFromCRM(data.error.message, "#auth_slide_restore_pass .auth-modal-enter .auth_header");
			    	$("#input_restore_email").addClass('error');
			    	setTimeout(function(){$("#restore_password_button_submit").prop('disabled', false);}, 1000);
					grecaptcha.enterprise.reset(auth.restorePWDRecaptcha);

			    }
			    else{
			    	ClearErrors("Письмо с восстановлением пароля отправлено, проверьте почту ");
			    	auth.goToSlide('auth_slide_restore_pass_sent');
			    	window.dataLayer.push({
			    	  event: "trackEvent",
			    	  eventCategory: "recovery",
			    	  eventAction: "open",
			    	  eventLabel: "sendEmail"
			    	});
			    	// отключить нижний блок окна
			    	$(".auth-modal-footer").hide();
			    	$(".auth-modal-content").addClass('short');
			    	$("#restore_password_button_submit").prop('disabled', false);
					grecaptcha.enterprise.reset(auth.restorePWDRecaptcha);
			    }
			}).fail(function (e) {
				alert("Ошибка:  нет ответа от сервера");
			});
		});

	}, // restorePassword

	CheckRestorePassword : function() {

		// console.log("CheckRestorePassword init");

		// console.log("debug:" + auth.urlParams.get('mail') + ", " + auth.urlParams.get('restorepasswordcode') );

		if (auth.urlParams.get('mail')  && auth.urlParams.get('restorepasswordcode') ){

			console.log("CheckRestorePassword activate");
			// Показываем окно
			auth.goToSlide('auth_slide_restore_pass_new_pass');


			$("#auth_reset_pass").click(function(){
				console.log('CheckRestorePassword working...');

				$("#auth_reset_pass").prop('disabled', true)

				if ($('#input_restore_pass1').val() != $('#input_restore_pass2').val() ){
			    	ErrorFromCRM("Введенные пароли не совпадают", "#auth_slide_restore_pass_new_pass .auth-modal-enter .auth_header");
			    	$("#auth_reset_pass").prop('disabled', false)
					return;
				}

				if ($('#input_restore_pass1').val() == "" ){
			    	ErrorFromCRM("Вы не ввели новый пароль", "#auth_slide_restore_pass_new_pass .auth-modal-enter .auth_header");
			    	$("#auth_reset_pass").prop('disabled', false)
					return;
				}


				var obj = {
						"method": "RestorePassword",
						"params": {
							"NewPassword"			: $("#input_restore_pass1").val(),
							"RestorePasswordCode"	: auth.urlParams.get('restorepasswordcode'),
							"Mail"					: auth.urlParams.get('mail'),
						}
				};


				$.ajax({
				    method: "POST",
				    data: JSON.stringify(obj),
				    url: "https://kinoteatr.ru/cgi-bin/api.pl",
				    dataType: "json"
				}).done(function (data) {

				    console.log(data);

				    window.dataLayer.push({
				      event: "trackEvent",
				      eventCategory: "recovery",
				      eventAction: "send",
				      eventLabel: "changePass"
				    });



				    if(data.error){
				    	ErrorFromCRM(data.error.message, "#auth_slide_restore_pass_new_pass .auth-modal-enter .auth_header");
				    	$("#input_restore_email").addClass('error');
				    	setTimeout(function(){$("#auth_reset_pass").prop('disabled', false);}, 1000);

				    }
				    else{
				    	ClearErrors("Пароль изменен");

				    	auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
				    	auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
				    	auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);


				    	auth.goToSlide('auth_slide_restore_pass_success');
				    	window.dataLayer.push({
				    	  event: "trackEvent",
				    	  eventCategory: "recovery",
				    	  eventAction: "open",
				    	  eventLabel: "changeSuccess"
				    	});

				    	// отключить нижний блок окна
				    	$(".auth-modal-footer").hide();
				    	$(".auth-modal-content").addClass('short');




				    }
				}).fail(function () {
					alert("Ошибка:  нет ответа от сервера");
				});
			});

		} // if

	}, // restorePasswordCreateNewPassword

	// запрос на вход через VK
	loginVK : function() {

		// console.log("LoginVK init");
		$("#auth-vk_submit").click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "click",
			  eventLabel: "vk"
			});

			var myWindow = window.open("https://oauth.vk.com/authorize?client_id=7116986&display=page&redirect_uri=https://kinoteatr.ru/auth/modal.html&scope=email,photos&response_type=code&v=5.101",
				"VkWindow",
				"width=700,height=340"
				);
		});


	}, // loginVK

	// сюда идет редиректо от VK с параметром ?code=
	loginCheckForVKReply : function() {

		// console.log("loginCheckForVKReply init");

		// console.log("DEBUG auth.urlParams.get('scope'): ", auth.urlParams.get('scope'));

		// есть code,  но нет state (Facebook) и нет scope (Google)
		if ((auth.urlParams.get('code')) && (auth.urlParams.get('state') != "facebook") && (!auth.urlParams.get('scope'))){
			console.log("loginCheckForVKReply active");

			var obj = {
					"method": "VKUserLogin",
					"params": {
						"Code"					: auth.urlParams.get('code'),
					}
			};



			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    console.log('VKUserLogin reply:', data);

			    // return;

			    if(data.error){
					window.opener.auth.goToSlide('auth_slide_restore_pass_bad_link');
			    	window.opener.ErrorFromCRM(data.error.message, window.opener.$("#auth_slide_restore_pass_bad_link .auth-modal-enter .auth_header"));

			    	// отключить нижний блок окна
			    	window.opener.$(".auth-modal-footer").hide();
			    	window.opener.$(".auth-modal-content").addClass('short');

			    	window.close();
			    }

			    else{
			    	window.opener.ClearErrors("Авторизация VK завершена успешно");

			    	window.opener.auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
			    	window.opener.auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
			    	window.opener.auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);

			    	window.opener.auth.CheckAuth();
			    	window.opener.auth.closeWindow();

			    	// если авторизация в vipplay - не уходим
			    	if (/\/kinoteka\//.test(window.opener.location.href)){
			    		console.log('kinoteka auth', );
			    		window.opener.location.reload();
			    		window.close();
			    		return;
			    	}

					console.log('normal auth, close window...', );

			    	window.opener.location.href = "/bonus/";
			    	window.close();




			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});



		} // if

	}, // loginCheckForVKReply

	// запрос на вход через FB
	loginFB : function() {

		// console.log("LoginFB init");
		$("#auth-fb_submit").click(function(){
			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "click",
			  eventLabel: "fb"
			});

			var myWindow = window.open("https://www.facebook.com/v4.0/dialog/oauth?client_id=973790036294407&redirect_uri=https://kinoteatr.ru/auth/modal.html&state=facebook&scope=email",
				"FbWindow",
				"width=700,height=340"
				);
		});


	}, // loginVK

	// сюда идет редиректо от FB с параметром ?code=
	loginCheckForFBReply : function() {

		// console.log("loginCheckForFBReply init");
		if ((auth.urlParams.get('code')) && (auth.urlParams.get('state') == "facebook")){
			console.log("loginCheckForFBReply active");

			var obj = {
					"method": "FBUserLogin",
					"params": {
						"Code"					: auth.urlParams.get('code'),
					}
			};



			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    window.opener.console.log(data);


			    if(data.error){
					window.opener.auth.goToSlide('auth_slide_restore_pass_bad_link');
			    	window.opener.ErrorFromCRM(data.error.message, window.opener.$("#auth_slide_restore_pass_bad_link .auth-modal-enter .auth_header"));

			    	// отключить нижний блок окна
			    	window.opener.$(".auth-modal-footer").hide();
			    	window.opener.$(".auth-modal-content").addClass('short');

			    	window.close();
			    }

			    else{
			    	window.opener.ClearErrors("Авторизация FB успешна");

			    	window.opener.auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
			    	window.opener.auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
			    	window.opener.auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);
			    	window.opener.auth.CheckAuth();
			    	window.opener.auth.closeWindow();
			    	// если авторизация в vipplay - не уходим
			    	if (/\/kinoteka\//.test(window.opener.location.href)){
			    		window.opener.location.reload();
			    		window.close();
			    		return;
			    	}


			    	window.opener.location.href = "/bonus/";
			    	window.close();



			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});



		} // if

	}, // loginCheckFofFBReply

	// запрос на вход через google
	loginGoo : function() {

		// console.log("LoginGoo init");
		$("#auth-go_submit").click(function(){

			window.dataLayer.push({
			  event: "trackEvent",
			  eventCategory: "entrance",
			  eventAction: "click",
			  eventLabel: "google"
			});

			var myWindow = window.open("https://accounts.google.com/o/oauth2/v2/auth?scope=https://www.googleapis.com/auth/userinfo.email&access_type=offline&include_granted_scopes=true&redirect_uri=https://kinoteatr.ru/auth/modal.html&response_type=code&client_id=443926406331-c2ihdbgpv4npjc9cv1dbnrerlkag6bp0.apps.googleusercontent.com",
				"GooWindow",
				"width=700,height=700"
				);
		});


	}, // loginGoo



	// сюда идет редирек от Google с параметром ?code=
	loginCheckForGooReply : function() {

		// console.log("loginCheckForGooReply init");
		// Есть code и есть session_statte
		/* https://kinoteatr.ru/auth/modal.html
		?code=4%2F0AY0e-g7GrkS6_cFcu1EYLrpcCRS14NMNEoj8zwdCcYNJS5bnVv7fjrCj0DNCnKkz7U4e_Q
		&scope=email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+openid
		&authuser=0
		&prompt=consent#
		*/
		if ((auth.urlParams.get('code')) && (auth.urlParams.get('scope'))){
			console.log("loginCheckForGooReply active");

			var obj = {
					"method": "GoogleUserLogin",
					"params": {
						"Code"					: auth.urlParams.get('code'),
					}
			};



			$.ajax({
			    method: "POST",
			    data: JSON.stringify(obj),
			    url: "https://kinoteatr.ru/cgi-bin/api.pl",
			    dataType: "json"
			}).done(function (data) {

			    window.opener.console.log("GetFrom GoogleUserLogin");
			    window.opener.console.log(data);



			    if(data.error){
					window.opener.auth.goToSlide('auth_slide_restore_pass_bad_link');
			    	window.opener.ErrorFromCRM(data.error.message, window.opener.$("#auth_slide_restore_pass_bad_link .auth-modal-enter .auth_header"));

			    	// отключить нижний блок окна
			    	window.opener.$(".auth-modal-footer").hide();
			    	window.opener.$(".auth-modal-content").addClass('short');

			    	window.close();
			    }

			    else{
			    	window.opener.ClearErrors("Авторизация Google успешна");

			    	window.opener.auth.createCookie("k_sessionId", 	data.result.SessionId, 365);
			    	window.opener.auth.createCookie("k_sessionMail", 	data.result.Mail, 365);
			    	window.opener.auth.createCookie("k_sessionAvatar", data.result.Avatar, 365);
			    	window.opener.auth.CheckAuth();
			    	window.opener.auth.closeWindow();

			    	// если авторизация в vipplay - не уходим
			    	if (/\/kinoteka\//.test(window.opener.location.href)){
			    		window.opener.location.reload();
			    		window.close();
			    		return;
			    	}

			    	window.opener.location.href = "/bonus/";
			    	window.close();



			    }
			}).fail(function () {
				alert("Ошибка:  нет ответа от сервера");
			});



		} // if

	}, // loginCheckFofFBReply





	// проверка сессии
	CheckAuth : function() {

		// console.log("CheckAuth init");

		if (getCookie("k_sessionId") && getCookie("k_sessionId").length ){
			$(".my_status").text("авторизован " + getCookie("k_sessionMail"));
		} else {
			$(".my_status").text("аноним");
		}

		if(this.authCallback){
			this.authCallback();
		}
	}, // init : function()


	// проверка на залогированность
	isUserLogged: function(){

		var isLogged = false;
		if (getCookie("k_sessionId") && getCookie("k_sessionId").length > 0  ){
			isLogged = true;
		}
		return isLogged;

	}, // isUserLogged: function()


	// получить детали пользователя
	getUserDetails: function(){

		var user = {
			islogged: false,
			email: "",
			phone: "",
			sessionId : ""
		};
		user.islogged = auth.isUserLogged();
		if (user.islogged){
			user.islogged 	= true;
			user.sessionId 		= getCookie("k_sessionId");
			user.email  		= getCookie("k_sessionPhone");
			user.avatar 	= getCookie("k_sessionAvatar");
		}
		return user;

	}, // getUserDetails


	// показ окна входа если надо
	loginUser: function(this_callback){
		if(this_callback) this.authCallback = this_callback;


		if (!auth.isUserLogged()){
			// временно ставим инфо окно с оповещением о смене авторизации
			// if (!getCookie("k_warning1")){

			// 	window.dataLayer.push({
			// 	  event: "trackEvent",
			// 	  eventCategory: "recovery",
			// 	  eventAction: "open",
			// 	  eventLabel: "recoveryPass"
			// 	});

			// 	auth.createCookie("k_warning1",	"shown", 365);
			// 	auth.showWindowWelcome();
			// } else {

				// переход на слайд с логином
				auth.goToSlide(undefined, true);
			// }


		} else {
			console.log("User already logged!")
		}

	}, // loginUser: function(){

	// запрос сесии пользователя
	getUserSession: function(){

		var sessionId;
		if (auth.isUserLogged()){
			sessionId = getCookie("k_sessionId");
		}

		return sessionId;

	}, // getUserSession


	// Функция создания куки
	createCookie: function(name, value, days) {
	    var expires = "", date = new Date();

	    if (days) {
	        date.setTime(date.getTime()+(days*86400000));
	        expires = "; expires="+date.toGMTString();
	    }
	    document.cookie = name+"="+value+expires+"; path=/; domain=.kinoteatr.ru";

	},	// createCookie


	//  общее окно с ошибкой
	showErrorWindow : function(errorMessage) {

		console.log("showErrorWindow");

    	$('#auth_slide_common_error .auth-modal-enter p.auth_header.error').text(errorMessage);
    	auth.goToSlide('auth_slide_common_error');


	}, // showErrorWindow




}; // auth object




function validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function ErrorFromCRM(text, field) {

	console.log("Error detect: " + text );
	$(field).eq(0).removeClass("green").addClass("error").text(text);
	$("#error_message").text(text);
};


// функция для отладки modal.html. В реальном приложении не работает.
function ClearErrors(text) {
	// здесь очищаем все ошибки полей
	var message = "Ok";
	if (text){
		message = text;
	}
	$("#error_message").text(message);
};



// Функция получения куки
function getCookie(name) {
    var value = "; " + document.cookie,
        parts = value.split("; " + name + "=");
    if (parts.length == 2) return parts.pop().split(";").shift();
}



auth.init();

// начальные события регистрации по тел
auth.reg_init();

// начальные события логина
auth.login_by_phone_init();

// проверить авторизацию
auth.CheckAuth();

auth.restorePassword();


// Перехват событий входа по прямой ссылке:
	// Проверка, не было ли подтверждения регистрации: прямой вход по URL
	auth.CheckForEmailConfirmation();

	// Проверка, не было ли подтверждения восстановления пароля: прямой вход по URL
	auth.CheckRestorePassword();


