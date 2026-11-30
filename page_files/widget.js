// import {paymentsJson, reservationJson} from './barJson.js';
// import {reservationJson} from './barJson.js';


// import {vodJson} from './vodJson.js';
// console.log("vodJson: ", vodJson);
// window.vodJson = vodJson;

// import {vodTypesFromSessionJson} from './vodTypesFromSession.js';
// console.log("vodTypesFromSessionJson: ", vodTypesFromSessionJson);
// window.vodTypesFromSessionJson = vodTypesFromSessionJson;

// VOD: Временно замыкаем все на Москву
// window.city_id = 1;


window.vodJson = {};


window.startTime = 0;


import { BuildHallPlan } from './buildhallplan.js?v=33';

var isIOS = iOS();
var isIOS_12 = iOS() && iOS12();

// $(document).ready(function(){

window.mobileVersion = false;
var cinemaTablet = false; // флаг оформления заказа через планшет специального сотрудника к/т
if ( getCookie("k_cinemaTablet") ) cinemaTablet = true;
if ( window.innerWidth < 700 && !cinemaTablet ) window.mobileVersion = true;


var showAgreement = false;

// position для draggable
window.position = { x: 0, y: 0 }





export var widget = {



    // apiUrl: "https://kinoteatr.ru/cgi-bin/api_widget.pl",
    apiUrl: "",
    apiUrl2: "",
    gPayEnv: '',
    giftDev: '',

	// Флаг о том, что отправку событий в GTM выполняем через события
	// делаем так на сайте Пионер. Дефолтный вариант - на кинотеатре
	bGtmUseEvents: false,
    // создаем default объект
    createDefaultObject: async function() {

        // переменная для карусели
        widget.owl;
        widget.owl_images = [];


        widget.version = 1.81;
		widget.bStartChoosingPlaces = false;


        widget.bar = {};

        await widget.loadConfig();

        // объект со всеми продуктами бара
        widget.barProducts = {};


        // табы содержимого бара
        widget.barTabs = ["", "", "", "", "", "", "", "", ""];

        // содержимое корзины бара
        widget.barBasket = {
            // "29": {
            //    Id: "29",
            //    Price: "590",
            //    ProductNumber: "2",
            //    ProductPrice: 0,
            // },
            // "19": {
            //    Id: "19",
            //    Price: "150",
            //    ProductNumber: "1",
            //    ProductPrice: 0,
            //  ReadOnly: true,
            // },
        };

        // корзина билетов
        widget.ticketsBasket = [

                // {
                //   DiscountCode: "111",
                //   PlaceID     : "32851",
                //   Price       : 325,
                //   Row      : 11,
                //   Place       : 12,
                // },

        ],




        // ссылка на кнопку всплывашки  бара
        widget.сalleeBarPopupButton = "",

        // индекс верхнего меню
        widget.currentMenuIndex = 0,
        widget.currentMenuId = 0,

        // шаблоны popup для продукта и комбо
        widget.popupTemplateProduct = "",
        widget.popupTemplateCombo = "",

        widget.popupTemplateComboRadio = "",
        widget.popupTemplateComboComponent = "",

        // шаблон пустой корзины
        widget.basketEmptyTemplate = "",

        // шаблон товара в нижней корзине (экран 2 )
        widget.basketBottomProductTemplate = "",

        // шаблон билета в нижней корзине
        widget.basketBottomTicketTemplate = "",

        // шаблон типа скидки на билет
        widget.priceTypeTemplate = "",


        // уровень скидки в СберСпасибо
        widget.discountCode = 0,
        // выбранный тип оплаты карта, лояльность, сбер и т.п.: "Card", "SberSpasibo", "PayType_1"
        widget.payType = "SBP",
        // варианты оплаты
        widget.payTypeObj = {},
        // полная сумма оплаты
        widget.allSum = 0,

        //
        widget.paymentToken = "",


        widget.selectedSeats = 0,

        // Сессия пользователя в ЛК на сайте
        widget.sessionId = 0,

        // ID корзины
        widget.BuySessionId = 0,

        // UCS сессия
        widget.ucsSessionId = 0,

        // ID КТ для прямой покупки в баре
        widget.CinemaId = 0,

        widget.CancelllationOrderId = false,

        // объект на VOD действия: кинотеатр, дата, сеанс, тип покупки
        widget.vod = {};

        // ID фильма для VOD
        widget.vod.MovieId = 7169;
        widget.sbp_timeout = 600;


        widget.flagCSSandJSLoaded = false;

        // завершено ли загрузка плана зала
        widget.flagHallPlanLoaded = false;

        // тип подписки VipPlay
        widget.vipPlaySubscr = {};
        widget.vipPlaySubscr.type = null;

        // оплата по пушкинской карте
        widget.payByPuskinCard = false;

        // опция для валентина, может быть: Valentine2022
        widget.valentine = "";

        //  тип покупки - идет при вызове виджета
        widget.buyType = "";
        widget.suboption = "";

        widget.reservationJson = "";
        widget.foodOrder = {};

        // сайт Пионер
        widget.isPioneer = false;

		widget.closeFlag = false;

        widget.sberSpasiboBalance = 0;
        widget.sberSpasiboParticipantStatus = false;

        // ставить ли иконки для сидений
        widget.customSeats = false;
        // объект, где храним все данные по иконкам 
        widget.customSeatsObj = {};

        // widget.customSeats = true;

    },



    loadConfig: async function() {
        // return;

        var response = await fetch('/cgi-bin/pay.pl', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ jsonrpc: "2.0", method: 'GetConfig', id: 1 })
        });

        var config = await response.json();
        if (config && config.result && typeof(config.result) == 'object') {
            Object.keys(config.result).forEach(key => { widget[key] = config.result[key]; });
        }
    },

    // загружает внешние CSS и JS файлы
    loadCSSandJS: function() {

        if (widget.flagCSSandJSLoaded) return;
        widget.flagCSSandJSLoaded = true;

        $('head').append(`<link rel="stylesheet" type="text/css" href="/widget/widget.css?v=${widget.version}">`);

        // для Пионера подгружаем расширенные стили
        if ((document.location.host).includes('pione')){
        	$('head').append(`<link rel="stylesheet" type="text/css" href="/widget/widget_pioneer.css?v=${widget.version}">`);
        	widget.isPioneer = true;
        }


        $('head').append('<script  src="/widget/js/svg.min.js"></script>');
        $('head').append('<script  src="/widget/js/interact.min.js"></script>');

        // GooglePay LOCK
        //$('head').append(`<script  src="/widget/js/gpay.js?v=1.2"></script>`);

        $('head').append('<link rel="stylesheet" type="text/css" href="/widget/css/flatpickr_custom.css?v=1.7">');

        // Подключаем ApplePay только на устройствах, где есть соответствующий WebAPI

        // ApplePay LOCK
        //if (window.ApplePaySession)
        //    $('head').append(`<script  src="/widget/js/applepay.js?v=1.4"></script>`);
        // Подключаем GoolePay

        // $('head').append('<script  src="https://pay.google.com/gp/p/js/pay.js"></script>');


        // инициализация блока draggble только не для ios12

        interact('.draggable')
            .draggable({
                // enable inertial throwing
                inertia: true,
                // keep the element within the area of it's parent
                modifiers: [
                    interact.modifiers.restrictRect({
                        restriction: 'parent',
                        elementRect: { left: 0, right: 1, top: 0, bottom: 1.0 },
                        endOnly: true
                    })
                ],
                // enable autoScroll
                // autoScroll: true,

                listeners: {
                    start(event) {
                        console.log("start draggable", event.type, event.target)
                    },
                    move(event) {
                        window.position.x += event.dx
                        window.position.y += event.dy

                        event.target.style.transform =
                            `translate(${window.position.x}px, ${window.position.y}px)`
                    },
                }

            })



        var thisTime = Date.now();
        console.log('loadCSSandJS real finished: ', thisTime - window.startTime, 'ms');



    },


    // начальная инициализация виджета
    // именно эту функция вызывается извне, для старта:
    // widget.initWidget(session_ucs_id); -- обычный вызов для сеанса
    // widget.initWidget(null, 'vod', '2081'); -- вызов VOD для фильма 2081
    // widget.initWidget(null, 'vodSochi', '2081'); -- вызов VOD спецпроекта для залов Сочи

    initWidget: async function(ucsSessionId, buyType, movieId, suboption) {

        // защита от повторного запуска
        if (window.flagWidgetExist) return;
        window.flagWidgetExist = true;


        window.startTime = Date.now();



        var thisTime = Date.now();
        console.log('initWidget start: ', thisTime - window.startTime, 'ms');
        // console.log('ucsSessionId: ', ucsSessionId);
        // console.log('buyType: ', buyType);
        // console.log('movieId: ', movieId);



        // заполняем объект начальными значениями
        await widget.createDefaultObject();
        widget.loadCSSandJS();

        widget.buyType = buyType;
        widget.suboption = suboption;

        // временно 
        // widget.buyType = "quiz";




        $("body").append("<div id='widget-container'></div>");
        $('#widget-container').load(`/widget/widget.html?v=${widget.version}`, function(responseTxt, statusTxt, xhr) {



        	// Если фильм "ждун" - меняем. Тут для примера UCS session, в реальности надо BuyType поменять на Zhdun
        	if (buyType == "zhdun"){
        		console.log('zhdun zhdun! ', );
        		// меняем картинку загрузчика
        		$('.spinner').hide();
        		$('.zhdun_preloader').show();
        		$('.preloader_text_main').text('Ждун старается, скоро всё будет...');
        	}







            // widget.gotoStep('step_limit5tickets');

            // widget.gotoStep('step_agreement');

            // Переход к слайду 1
            {
                // history.pushState({page: "step1"}, "title 1");
                // widget.initStep1();
                // widget.gotoStep('step1');
            }

            // Переход к слайду 2
            {
            //    widget.gotoStep('step2_bar');
            //    widget.recalcTotalBasket();
            }
            // widget.gotoStep('step_timeisout');

            // Переход к слайду 3
            {
                // widget.initTimeCountdown();
                // widget.initStep3();
                // widget.gotoStep('step3_payment');
            }

            // Переход к слайду 4
            {

                // widget.initStep4();
                // widget.gotoStep('step4_payment');
            }

            // VOD 1 - выбор кинотеатра, зала, сеанса
            {
                //          widget.initStepVod1();
                //          // выключаем preloader
                //          $('.step_preloader').fadeOut(200);
                //          history.pushState({ page: "step_vod1" }, "");
                //          widget.gotoStep('step_vod1');
                //          widget.setEvents();
                // return;
            }

            // VOD 2 - выбор типа покупки
            {
                //          widget.initStepVod2();
                //          // выключаем preloader
                //          $('.step_preloader').fadeOut(200);
                //  	        widget.gotoStep('step_vod2');
                //          widget.setEvents();
                // return;
            }

            // Проверка Vipplay
            //         {
            //          widget.initStepVipplay1();
            //          // выключаем preloader
            //          $('.step_preloader').fadeOut(200);
            //          history.pushState({ page: "step_vipplay1" }, "");
            //          widget.gotoStep('step_vipplay1');
            //          widget.setEvents();
            // return;
            //         }

            // Проверка Vipplay
            //         {
            //          // widget.initStepVipplay1();
            //          // выключаем preloader
            //          $('.step_preloader').fadeOut(200);
            //          history.pushState({ page: "step_vipplay1" }, "");
            //          widget.gotoStep('step_vipplay_promo');
            //          widget.setEvents();
            // return;
            //         }



            // Все события после загрузки widget
            if (statusTxt == "success") {

                $('.step_preloader').fadeIn(200);
                // return;

                // VOD покупка вызов widget.init("что_угодно", VOD )
                if (buyType == "vod" || buyType == "vodSochi") {

                    // временно комментируем
                    // (showAgreement)   ? widget.gotoStep('step_agreement') : widget.gotoStep('step1');

                    widget.vod.MovieId = movieId;
                    widget.initStepVod1();
                    // выключаем preloader
                    // $('.step_preloader').fadeOut(200);
                    history.pushState({ page: "step_vod1" }, "");
                    widget.gotoStep('step_vod1');
                    widget.setEvents();
                }

                // если покупка в баре напрямую
                else if (buyType == "barOnlyPurchase"){

                	// включить прелоадер
                	// $('.step_preloader').fadeIn(200);

                	console.log('Покупка в баре напрямую! ---------------------------');
                	widget.setEvents();
                	widget.CinemaId = ucsSessionId;


                	// прогрузка бара
                	(async function() {
                		// генерим сессию для бара
                		await widget.getBarSessionId();
            			await widget.loadBarProducts();
            		   	widget.gotoStep('step2_bar');
            		   	widget.recalcTotalBasket();
                	})();




                }


                // Vipplay покупка вызов widget.init("что_угодно", VipPlay )
                else if (buyType == "vipplay") {
                    (async function() {
                    	widget.setEvents();
                        await widget.initStepVipplay1();
                        widget.vipPlaySubscr.type = 7;
                        await widget.vipplayGotoBasket();
                    })();


                    // выключаем preloader
                    //                   $('.step_preloader').fadeOut(200);
                    //                   history.pushState({ page: "step_vipplay1" }, "");
                    //                   widget.gotoStep('step_vipplay1');
                    //                   widget.setEvents();
                }

                // обычный вызов  widget.init("987895789544")
                else {

                    if (buyType == "Valentine2022")
                        widget.valentine = buyType;

                    // временно комментируем
                    // (showAgreement)   ? widget.gotoStep('step_agreement') : widget.gotoStep('step1');

                    widget.ucsSessionId = ucsSessionId;
                    widget.setEvents();
                    // делаем специальную задержку для ждуна
                    if (buyType == "zhdun"){
	                    setTimeout(function(){
		                    widget.loadHallPlan();
		                    widget.recalcSelectedSeatsPopup();
	                    }, 4000);
                    }
                    else {
                    	widget.loadHallPlan();
                    	widget.recalcSelectedSeatsPopup();
                    }

                }
            }
            
            // демо: включаем подтверждение покупки 
            




            if (statusTxt == "error")
                alert("Error: " + xhr.status + ": " + xhr.statusText);
        });
    },


    // переход к нужному экрану
    gotoStep: async function(step, message) {

        // console.log('Current visible: ', $('.layout:visible').attr('class'));

        console.log('gotoStep working: switch to ' + step);
        if ($('.' + step).is(":visible")) {
            console.log(`current step ${step} is already visible. Exit... `);
            return;
        }
        // Останавливаем предыдущие анимации (если были)
        $('.layout:visible').finish();

        if (step == 'step_errorloading') {
            $('.step_errorloading .message_error_details').html(message);
        }

        if (step == 'step2_bar') {
            // показываем баннер бара
            setTimeout(function(){
            	widget.createBarBannerPopup();
            }, 500);

        }



        // Ошибка 2122 - выбранные места уже заняты
        if (/2122/.test(message)) {
            $('.step_errorloading .jsReturnToStep1').show();
            $('.step_errorloading .jsCloseWidget').hide();
            $('.step_errorloading .message_error_head').html("К сожалению, одно из ваших мест уже занято");
            $('.step_errorloading .message_error_details').hide();
        } else {
            $('.step_errorloading .message_error_head').html("Ошибка");

            if (/2148/.test(message))
                $('.step_errorloading .message_error_head').html("Возврат не выполнен");

            if (/8888/.test(message)) {
                $('.step_errorloading .message_error_head').html("ВНИМАНИЕ!");
                $('.step_errorloading .message_error_details').html(message.replace("(Err-8888)", ""));
            }

	        // для закрытых сеансов меняем заголовок и убираем код ошибки
	        if (/2309/.test(message) || /2165/.test(message)) {
                $('.step_errorloading .message_error_head').html("ВНИМАНИЕ!");
                $('.step_errorloading .message_error_details').html(message.replace("(Err-2165)", ""));
            }

	        // не прошла оплата по бонусам спасибо
            if (/2188/.test(message)) {
                $('.step_errorloading .jsSkipPayBySpasibo').show();
                $('.step_errorloading .message_error_details').html(message.replace("(Err-2188) ", ""));
            }


            // ошибка vipplay - требуется авторизация для покупки
            if (/2220/.test(message)) {
                // включаем подсветку ошибки регистрации
                $('.auth_slide_init_error').show();
                auth.loginUser();
            }


            $('.step_errorloading .jsReturnToStep1').hide();
            $('.step_errorloading .jsCloseWidget').show();
            $('.step_errorloading .message_error_details').show();

        }



        // Если есть включенное окно - сначала гасим его
        if ($('.layout:visible').length) {
            $('.layout:visible').fadeOut(200, function() {
                $('.' + step).fadeIn(200);
            });
        } else {
            $('.' + step).fadeIn(200).css('opacity', '1');
        }

        
        // подвешиваем окно до окончания выбора кнопки 
        if (/2188/.test(message)) { 
            return new Promise(resolve => {
                
                // Ждем клик на кнопку ОК
                $('.jsSkipPayBySpasibo').on('click', function () {
                    console.log('do Promise.resolve', ); 
                    
                    resolve("skipSpasiboBonus_payByCard"); // Возвращаем текст и снимаем паузу
                });
            });

        }



    },



    // Загружаем план зала
    loadHallPlan: async function()  {

        if (getCookie("k_sessionId") && getCookie("k_sessionId").length > 0) {
            widget.SessionId = getCookie("k_sessionId");
        }

        // widget.sberSpasiboBalance = 154;
        
        // GetUserBalanceData писал Серега, она в sberid.js 
        if (typeof GetUserBalanceData == "function") {
            var sberSpasiboData = await GetUserBalanceData();
            if(sberSpasiboData?.status) {
                widget.sberSpasiboParticipantStatus = sberSpasiboData.participationStatus;
                widget.sberSpasiboBalance = sberSpasiboData.balance;
            }
        }

        var obj = {
            "method_type": "widget",
            "method": "GetHallPlan",
            "params": {

                // сессия сеанса
                "SessionId": widget.ucsSessionId,
                // сессия пользователя
                "RegistrationSessionId": widget.SessionId,
                // передаем текущий URL
                "SourceUrl": window.location.href,
                // Если вызов для Валентина
                "Suboption": widget.valentine,
                "Coords" : window.geoPosition,
                "SpasiboAvailableBalance": widget.sberSpasiboBalance,
                "SpasiboParticipantStatus": widget.sberSpasiboParticipantStatus,

            }
        };

        // если перешли сюда после VOD покупки
        if (widget.vod.sessionId) {
            obj.params.Suboption = "VOD";
            obj.params.MovieId = widget.vod.MovieId;
            obj.params.VODPayTypeId = widget.vod.purchaseType;
        }

        if (widget.buyType == "vodSochi") {
        	obj.params.Suboption = widget.suboption;
        }



        console.log("GetHallPlan ajax request: ", obj);
        var thisTime = Date.now();
        console.log('Перед загрузкой JSON плана зала: ', thisTime - window.startTime, 'ms');




        $.ajax({
            method: "POST",
            data: JSON.stringify(obj),
            url: widget.apiUrl,
            dataType: "json",

        }).done(function(data) {

            console.log('GetHallPlan ajax reply: ', data);

            var thisTime = Date.now();
            console.log('После загрузки JSON плана зала: ', thisTime - window.startTime, 'ms');


            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }
            // Если план зала загрузили
            window.hallplanJson = data;
            widget.BuySessionId = window.hallplanJson.result.BuySessionId;

            if (window.hallplanJson.result.FlagQuiz) { 
                widget.buyType = "quiz";
            }
            

            widget.flagHallPlanLoaded = true;

            //          // GooglePay LOCK
            //          if (window.hallplanJson.result.CinemaInfo.GooglePayMerchantLogin && widget.gPayEnv == 'PRODUCTION') {
            //                tokenizationSpecification.parameters.gatewayMerchantId = window.hallplanJson.result.CinemaInfo.GooglePayMerchantLogin;
            //          }




            history.pushState({ page: "step1" }, "title 1");
            widget.initStep1();


            var thisTime = Date.now();
            console.log('loadHallPlan real finished: ', thisTime - window.startTime, 'ms');

            // Выключаем прелоадер, включаем план зала
            $('.step_preloader').fadeOut('', function() { $('.step1').fadeIn() });

            widget.showStep1Popups();


            widget.loadBarProducts();



        }).fail(function() {
            widget.gotoStep('step_errorloading', "Не удалось загрузить план зала. Попробуйте повторить запрос позднее.");
            return;
        });

    },


    showStep1Popups: function() {

        var $popupTemplate = $('div[jsPopupTemplate]').clone();
        $popupTemplate.removeAttr('jsPopupTemplate');

        window.hallplanJson.result.Popups.forEach(function(thisPopupObj) {

            var $thisPopup = $popupTemplate.clone();
            if (thisPopupObj.Title != "")
                $thisPopup.find('.warning_18_plus-text-header').html(thisPopupObj.Title);

            $thisPopup.find('.warning_18_plus_maintext').html(thisPopupObj.Text);

            if (thisPopupObj.Url != "")
                $thisPopup.find('.warning_18_plus_href').attr('href', thisPopupObj.Url)
            else
                $thisPopup.find('.warning_18_plus_href').remove();

            $thisPopup.appendTo('.step1');
            console.log('$thisPopup.outerHeight(): ', $thisPopup.outerHeight());

            if (window.mobileVersion)
                // двигаем все остальные вниз
                $('.warning_18_plus_wrap').not(":last").not('[jspopuptemplate]').css({ top: `+=${$thisPopup.outerHeight()}px` });

            else
                // двигаем все остальные наверх
                $('.warning_18_plus_wrap').not(":last").not('[jspopuptemplate]').css({ top: `-=${$thisPopup.outerHeight()}px` });

            $thisPopup.show();

        });
    },

    showStep1Warning: function(title, text) {

        var $popupTemplate = $('div[jsPopupTemplate]').clone();
        $popupTemplate.removeAttr('jsPopupTemplate');

        var $thisPopup = $popupTemplate.clone();
        if (title != "")
            $thisPopup.find('.warning_18_plus-text-header').html(title);

        $thisPopup.find('.warning_18_plus_maintext').html(text);
        $thisPopup.find('.warning_18_plus_href').remove();

        $thisPopup.appendTo('.step1');
        // console.log('$thisPopup.outerHeight(): ', $thisPopup.outerHeight());

        if (window.mobileVersion)
            // двигаем все остальные вниз
            $('.warning_18_plus_wrap').not(":last").not('[jspopuptemplate]').css({ top: `+=${$thisPopup.outerHeight()}px` });

        else
            // двигаем все остальные наверх
            $('.warning_18_plus_wrap').not(":last").not('[jspopuptemplate]').css({ top: `-=${$thisPopup.outerHeight()}px` });

        $thisPopup.show();


    },






    // загрузить ассортимент бара
    loadBarProducts: async function({type, cinemaId} = {}) {

    	console.log('loadBarProducts type = ', type);

    	// очищаем список товаров
    	widget.barTabs = ["", "", "", "", "", "", "", "", ""];

    	var FlagPayPushkinCard = false;
    	var Suboption = "";

    	if (type == 'OrderFoodPushkin'){
    		FlagPayPushkinCard = true;
    		Suboption = "BuyBarProductsWithoutTickets";

    	}

        // return;
        var obj = {
            "method_type": "widget",
            "method": "GetBarProducts",
            "params": {
                "BuySessionId": widget.BuySessionId,
                "FlagPayPushkinCard" : FlagPayPushkinCard,
                "Suboption" : Suboption,
                "Cinema_ID": cinemaId,
            }
        };

        console.log("ajax request GetBarProducts", obj);

        await $.ajax({
            method: "POST",
            data: JSON.stringify(obj),
            url: widget.apiUrl,
            dataType: "json"
        }).done(async function(data) {

            console.log('ajax reply GetBarProducts: ', data);

            if (data.error) {
                // widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                // Передаем в объект ошибку, и дальшее будем ее обрабатывать
                widget.bar = data;
                widget.createPopupTemplates();
                return;
            }
            // Если бар загрузили
            widget.bar = data;
            widget.buildBarProducts();
            widget.createPopupTemplates();


            if (type == 'OrderFoodPushkin'){
            	widget.BuySessionId = widget.bar.result.BuySessionId;
            	// делаем запрос на получение DeliverySession

            	var obj = {
            	    "method_type": "widget",
            	    "method": "GetPlaceInOrderInNextHour",
            	    "params": {
            	        "BuySessionId": widget.BuySessionId,
            	    }
            	};

            	console.log("ajax request GetPlaceInOrderInNextHour", obj);

            	await $.ajax({
            	    method: "POST",
            	    data: JSON.stringify(obj),
            	    url: widget.apiUrl,
            	    dataType: "json"
            	}).done(function(data) {

            	    console.log('ajax reply GetPlaceInOrderInNextHour: ', data);

            	    if (data.error) {
            	    	widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
            	        return;
            	    }

            	    // widget.foodOrder.BarSessionId = data.result.SessionId;






            	}).fail(function() {
            	    alert('Error 72634! Не удалось загрузить json!');
            	});






            }




        }).fail(function() {
            console.error('Не удалось загрузить json бара!');
        });

    },

    // показать баннер бара
    createBarBannerPopup: function (){
    	// return;
    	// console.log('createBarBannerPopup working');
    	// console.log('widget.bar.result.Popup.Title: ', widget.bar.result.Popup.Title);

    	if (typeof widget.bar.result.Popup.Title != 'undefined'){
    		$('.widget_bar_popup_head').html(widget.bar.result.Popup.Title);
    		$('.widget_bar_popup_text').html(widget.bar.result.Popup.Description);
    		$('.widget_bar_popup_img').attr('src', widget.bar.result.Popup.Image);
    		$('.widget_bar_popup_button').html(widget.bar.result.Popup.ButtonText);

    		$('.widget_bar_popup_wrap').css('display', 'flex');
    		$('.widget_bar_popup_wrap').css('bottom', '0');
    	}
    },

    // показать баннер бара
    getBarSessionId: async function (){
    	var obj = {
    	    "method_type": "widget",
    	    "method": "GenerateBarSessionID",
    	    "params": {

    	        // id кинотеатра (передается через 1 параметр вызова, пожтому такое обращение )
    	        "Cinema_ID" : widget.CinemaId,
    	    }
    	};

    	console.log("GenerateBarSessionID ajax request: ", obj);

    	await $.ajax({
    	    method: "POST",
    	    data: JSON.stringify(obj),
    	    url: widget.apiUrl,
    	    dataType: "json",

    	}).done(function(data) {

    	    console.log('GenerateBarSessionID ajax reply: ', data);
    	    widget.BuySessionId = data.result.BuySessionId;

    	    // widget.BuySessionId = window.hallplanJson.result.BuySessionId;


    	}).fail(function() {
    	    widget.gotoStep('step_errorloading', "Не удалось загрузить план зала. Попробуйте повторить запрос позднее.");
    	    return;
    	});


    },



    // построить ассортимент бара
    buildBarProducts: function() {

		if( widget.closeFlag ) return; // ничего не делаем, если виджет уже закрыт

        $('.bar_top_menu_items').empty();

        // строим верхнее меню бара
        (widget.bar.result.Categories).forEach(function(item, menuIndex) {
            // console.log(item);
            var active = (menuIndex) ? "" : "active";
            var thisNavigateItem = `
                  <span class="bar_menu_top_single_item ${active}"  data-link="${item.ID}">
                      ${item.Name}
                  </span>`;
            if (active) widget.currentMenuId = item.ID;

            $('.bar_top_menu_items').append(thisNavigateItem);


            // строим конкретный продукт, пишем в шаблон
            // var $thisItem = $('.jsProductTemplate');
            var $thisItem = "";
            (widget.bar.result.Products[item.ID]).forEach(function(productItem, productIndex) {
                // console.log('productIndex: ', productIndex);
                // console.log('productItem: ', productItem);

                switch (productItem.Type) {
                    case 'Баннер':
                        $thisItem = $('.jsBannerTemplate');
                        break;
                    case 'Слайдер':
                        $thisItem = $('.jsCarouselTemplate');
                        break;
                    case 'Товар':
                        $thisItem = $('.jsProductTemplate');
                        break;
                    case 'Комбо':
                        $thisItem = $('.jsProductTemplate');
                        break;
                } // switch

                if (productItem.Type != "Слайдер")
                    $thisItem.attr('productId', productItem.ID);

                $thisItem.attr('productType', productItem.Type);
                $thisItem.attr('productPrice', productItem.Price);
                $thisItem.attr('productName', productItem.Name);
                widget.barProducts[productItem.ID] = productItem;

                // Слайдер
                if (productItem.Type == "Слайдер") {
                    // проходим по баннерам слайдера
                    widget.owl_images = productItem.BannersList;

                }
                // баннер
                else if (productItem.Type == "Баннер") {
                    $('img', $thisItem).attr('src', "https://s1.kinoteatr.ru" + productItem.Img)
                        .attr('alt', productItem.Name);

                    // заворачиваем в ссылку, если надо
                    console.log('productItem.BannersURL: ', productItem.BannersURL);
                    if (productItem.BannersURL != "")
                        $('img', $thisItem).wrap(`<a href='${productItem.BannersURL}' target="_blank"></a>`)
                }
                // товар
                else {
                    $('.product_name_text', $thisItem).html(productItem.Name);
                    $('.product_name_descr, .product_name_blur_descr', $thisItem).html(productItem.Description);

                    // цену или Price или PriceMin если определена
                    $('.product_price_real', $thisItem).html(
                        (productItem.PriceMin) ? ("от&nbsp;" + productItem.PriceMin + "&nbsp;₽") : (productItem.Price + "&nbsp;₽")
                    );
                    if (productItem.PriceOld > 0) {
                        $('.product_price_old', $thisItem).html(productItem.PriceOld + "&nbsp;₽").show();
                    } else {
                        $('.product_price_old', $thisItem).hide();
                    }


                    var thisImg = productItem.Img;
                    if (window.mobileVersion)
                        thisImg = productItem.Imgs.normal;

                    $('img.product_item_img', $thisItem).attr('src', "https://s1.kinoteatr.ru" + thisImg)
                        .attr('alt', productItem.Name);
                    if (productItem.Type == "Комбо") {
                        $('.product_add_button', $thisItem).attr("Type", "Комбо")
                            .text("Выбрать");
                    } else {
                        $('.product_add_button', $thisItem).attr("Type", "Товар")
                            .text("Добавить");
                    }
                }




                var $clone = $thisItem.clone(true).removeClass('jsProductTemplate jsBannerTemplate jsCarouselTemplate');
                // только в 0 меню добавляем
                if (!menuIndex) {
                    $clone.appendTo('.products_block_inner_wrap');
                }

                widget.barTabs[menuIndex] += $clone[0].outerHTML;



            }); // foreach по товарам


        }); // foreach по категориям

        // гасим шаблоны продуктов
        $('.jsProductTemplate, .jsBannerTemplate, .jsCarouselTemplate').hide();


        // Инициализируем карусель
        widget.owl = $(".widget-owl").owlCarousel({
            items: 1,
            loop: true,

        });
        console.log('Carousel intitialized: ', );



        // пересчитываем итого
        widget.recalcTotalBasket();


    },



    buildRecomendedProducts: function() {

        // смотрим нужно ли показывать рекомендуемые товары
        if ((typeof widget.bar.result.Recommended != 'undefined') && (!$.isEmptyObject(widget.bar.result.Recommended))) {

            $('.bar_recomend_goods').empty();


            let showRecommendedPopup = false; // если найдем хоть 1 товар без жестких критериев


            let ticketsCategories = [];



            //  собираем все категории билетов
            (widget.ticketsBasket).forEach(function(thisTicket) {
                ticketsCategories.push(thisTicket.PlaceType);
            });
            console.log('ticketsCategories: ', ticketsCategories);


            (widget.bar.result.Recommended).forEach(function(productItem, productIndex) {

            	//  проверяем, не относятся ли рекомендуемые товары только к нужным типам мест
            	let isRecommendedTicket = false;
            	let isRequireTickets = false; // если ли привязка к билетам


                let ticketsWithRecommendedProducts = 0;
                let thisRecomendedProduct = productItem;

                // если есть не пустой PlaceTypes для одного товара
                if (!$.isEmptyObject(thisRecomendedProduct.PlaceTypes)) {
                    isRequireTickets = true;
                    let thisProductplacetypes = thisRecomendedProduct.PlaceTypes;
                    // console.log('thisProductplacetypes: ', thisProductplacetypes);
                    //  если массивы пересекаются (категории билетов, и категории рекомендованных товаров )
                    ticketsCategories.forEach(
                        function(item) {
                            if (thisProductplacetypes.includes(item)) {
                                // console.log('нашли пересечение: ', );
                                isRecommendedTicket = true;
                                ticketsWithRecommendedProducts++;
                            }
                        }
                    );
                } else {
                	// если есть хоть один без привязок к типам мест
                	showRecommendedPopup = true;
                	isRequireTickets = false;
                }


                console.log('recomended productItem: ', productItem);
                let $thisRecProduct = widget.basketRecomendedGoodTemplate.clone();
                $thisRecProduct.find('.bar_recomend_good_text1').html(productItem.TypeShow + " товар");
                $thisRecProduct.find('.bar_recomend_good_text_head').html(productItem.Name);
                $thisRecProduct.find('.bar_recomend_good_text_descr').html(productItem.Description);
                $thisRecProduct.find('.bar_recomend_good_price').html(productItem.Price + "&nbsp;₽");

                // если рекомендованный продукт - Комбо
                if (productItem.Type == "Комбо"){
                	$thisRecProduct.find('.product_item_outer_wrap').attr('productId', productItem.ID);
                	$thisRecProduct.find('.product_item_outer_wrap').attr('productType', productItem.Type);
                	$thisRecProduct.find('.product_item_outer_wrap').attr('productPrice', productItem.PriceMin);
                	$thisRecProduct.find('.product_item_outer_wrap').attr('productName', productItem.Name);
                	widget.barProducts[productItem.ID] = productItem;

                	$thisRecProduct.find('.bar_recomend_good_plus').attr('Type', productItem.Type);



                	$thisRecProduct.find('.bar_recomend_good_price').html("от&nbsp;" + productItem.PriceMin + "&nbsp;₽");
                }




                // if ()
                $thisRecProduct.find('.bar_recomend_good_img').attr('src', "https://s1.kinoteatr.ru" + (productItem.Imgs.normal));

                // ставим кол-во товара - по числу билетов
                $thisRecProduct.find('.bar_recomend_good_input')
                    .attr('goodId', productItem.ID)
                    .attr('goodPrice', productItem.Price)
                    .attr('goodType', productItem.TypeShow)
                    .attr('FlagMaxNumEqTickets', productItem.FlagMaxNumEqTickets)
                    .attr('FlagMinNumEqTickets', productItem.FlagMinNumEqTickets)
                    .attr('MaxNum', productItem.MaxNum)
                    .attr('MinNum', productItem.MinNum);



                // для рекомендованных проставляем минимальное число из админки
                $thisRecProduct.find('.bar_recomend_good_input').val(productItem.MinNum);

                // FlagMinNumEqTickets: "1" - если флаг установлен то не даем меньше чем кол-во билетов
                if (productItem.FlagMinNumEqTickets == "1") {
                    $thisRecProduct.find('.bar_recomend_good_minus').attr('disabled', true);
                    $thisRecProduct.find('.bar_recomend_good_input').val(widget.ticketsBasket.length);
                }
                else {

					// если разрешенное число минимальных товаров >= чем число товаров в корзине
                    // if (parseInt(productItem.MinNum) >= widget.ticketsBasket.length) {
                        $thisRecProduct.find('.bar_recomend_good_minus').attr('disabled', true);
                    // }

                }

                // FlagMaxNumEqTickets: "1" - если флаг установлен то не даем больше чем кол-во билетов
                if (productItem.FlagMaxNumEqTickets == "1"){
                	//  если при этом заблокирован и минимум, то число товаров равно билетам в корзине
                	if (productItem.FlagMinNumEqTickets == "1") {
                    	$thisRecProduct.find('.bar_recomend_good_plus').attr('disabled', true);
                	}

                	// Если кол-во товаров уже равно числу билетов в корзине - то блокируем max
                	if ($thisRecProduct.find('.bar_recomend_good_input').val() == widget.ticketsBasket.length ){
                		$thisRecProduct.find('.bar_recomend_good_plus').attr('disabled', true);
                	}



                    // $thisRecProduct.find('.bar_recomend_good_input').val(widget.ticketsBasket.length);
                }



                // скрываем крестик, если товар обязательный
                if (productItem.TypeShow == "обязательный") {
                    $('.bar_recomend_close').hide();
                    // ставим число товаров = числу билетов в корзине (если нет ограничения на min и max )
                    if  (productItem.FlagMinNumEqTickets == "1" &&  productItem.FlagMaxNumEqTickets == "1" ){
                    	console.log('Обязательный и не выставлен min и max ', );
                    	$thisRecProduct.find('.bar_recomend_good_input').val(widget.ticketsBasket.length);
                    }


                    //  если есть привязка к рекомендованным товарам, то ставим число товаров по числу билетов попадающий в рекомендованные категории
                    if (isRequireTickets && isRecommendedTicket) {
                        $thisRecProduct.find('.bar_recomend_good_input').val(ticketsWithRecommendedProducts);
                    }

                }

                console.log('isRecommendedTicket =  ', isRecommendedTicket);
                console.log('isRequireTickets =  ', isRequireTickets);

				// если есть привязка и есть билеты, или нет привязки - то добавляем
				if ((isRequireTickets && isRecommendedTicket) || (!isRequireTickets)){
					showRecommendedPopup = true;
					$thisRecProduct.appendTo('.bar_recomend_goods');
				}



            });



            if (showRecommendedPopup){
            	$('.bar_recomend').show();
            }


            widget.recalcRecomendedGoods();


        } // конец рекомендованных товаров


    },

    recalcRecomendedGoods: function() {

        var totalRecGoods = 0;
        var totalRecGoodsPrice = 0;


        $('.bar_recomend_good').each(function() {

            // console.log('$(this): ', $(this));
            var $thisRecGoodInput = $(this).find('.bar_recomend_good_input');

            // считаем итого
            totalRecGoods += parseInt($thisRecGoodInput.val());
            totalRecGoodsPrice += parseInt($thisRecGoodInput.val()) * parseInt($thisRecGoodInput.attr('goodPrice'));

        });

        if (totalRecGoods == 0) {
            $('.bar_recomend_good_total_button').html('Пропустить');
        } else {
            $('.bar_recomend_good_total_button').html('Добавить');
        }


        $('.bar_recomend_good_total_text').html(
            getWordGoodsOnly(totalRecGoods) + " за " + totalRecGoodsPrice + "&nbsp;₽"
        );


    },


    // делаем шаблоны popup для продукта и комбо
    createPopupTemplates: function({createType} = {}) {

        // console.log('createPopupTemplates working...');

        widget.popUpSeatTemplate = $('.selected_seats_popup_this_seat[jsThisSeatTemplate]').clone();
        $('.selected_seats_popup_this_seat[jsThisSeatTemplate]').remove();


        widget.spasiboScaleItemTemplate = $('div[jsSberBonusScaleItemTemplate]').clone();


        widget.popupTemplateCombo = $('div[jsTemplateCombo]').clone();

        widget.popupTemplateProduct = $('div[jsTemplateProduct]').clone();
        // console.log('widget.popupTemplateProduct: ', widget.popupTemplateProduct.html());

        widget.popupTemplateComboRadio = $('fieldset[jsTemplateComboRadio]').clone();
        widget.popupTemplateComboComponent = $('fieldset[jsTemplateComboComponent]').clone();
        // widget.popupTemplateComboRadioLabel  = $('.combo_radio_select_group').clone();



        // console.log('widget.popupTemplateComboRadio: ', widget.popupTemplateComboRadio);

        $('.bar_popup_duty').empty();
        $('.bar_popup_duty').prepend(widget.popupTemplateProduct.clone());


        // вставить на место
        // $('.bar_popup_duty').prepend(widget.popupTemplateCombo.clone());

        // нижняя корзина
        widget.basketEmptyTemplate = $('div[jsEmptyBasketTemplate]').first().clone();

        widget.basketBottomProductTemplate = $('div[jsBottomBasketProductTemplate]').clone();
        widget.basketBottomProductTemplate.find('.bar_bottom_combo_item_total').remove();

        widget.basketBottomComboTemplate = $('div[jsBottomBasketProductTemplate]').clone();
        widget.basketBottomComboTemplate.find('.bar_bottom_product_plusminus_wrap').remove();

        widget.basketBottomTicketTemplate = $('div[jsBottomBasketTicketTemplate]').clone();

        widget.basketRecomendedGoodTemplate = $('div[jsBasketRecomendedGoodTemplate]').clone();



        $('.bar_bottom_total_basket_wrap').empty();





        // вставляем пустоту
        // $('.bar_bottom_total_basket_wrap').prepend(widget.basketEmptyTemplate.clone());

        // Вставка комбо
        // $('.bar_bottom_total_basket_wrap').prepend(widget.basketBottomComboTemplate.clone());

        // Вставка продукта
        // $('.bar_bottom_total_basket_wrap').prepend(widget.basketBottomProductTemplate.clone());


        // вставка билета
        // $('.bar_bottom_total_basket_wrap').prepend(widget.basketBottomTicketTemplate.clone());

    },



    // запросы к backend перед экраном оплаты
    requestsBeforeStep3: async function() {

        var data = "";

        try {


            // если НЕ заказ еды в зал, то отправляем билеты на сервер

            if (widget.buyType != "OrderFood" && widget.buyType != "barOnlyPurchase"){

	            var obj = {
	                "method_type": "widget",
	                "method": "AddTicketsToBasket",

	                "params": {
	                    "BuySessionId": widget.BuySessionId,
	                    "Option": "DeleteOldTickets",
	                    "TicketsList": [
	                        // {
	                        //    "PlaceID": "33210",
	                        //    "DiscountCode": "111"
	                        // },
	                    ],
	                }
	            };

	            (widget.ticketsBasket).forEach(function(thisTicket) {
	                // console.log('thisTicket: ', thisTicket);
	                obj.params.TicketsList.push(thisTicket);
                });
                
                // для квиза - не передаем билеты 
                if (widget.buyType == "quiz") {
                    delete obj.params.TicketsList;
                    obj.params.NumberOfTickets = widget.ticketsBasket.length;
                } 



	            console.log("fetch request: ", obj);

	            var response = await fetch(widget.apiUrl, {
	                method: 'POST',
	                // headers: {
	                //   'Content-Type': 'application/json'
	                // },
	                body: JSON.stringify(obj)
	            });

	            var data = await response.json();
	            console.log("fetch result:", data);
	            if (data.error) {
	                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
	                return;
	            }

            }




            // отправляем все товары на сервер

            if (!widget.isPioneer){


            	data = "";

            	var obj = {
            	    "method_type": "widget",
            	    "method": "AddProductToBasket",
            	    "params": {
            	        "BuySessionId": widget.BuySessionId,
            	        "Option": "DeleteOldProducts",
            	        "ProductsList": [],
            	    }
            	};

            	// проход по бару
            	Object.keys(widget.barBasket).forEach(function(thisKey) {
            	    var thisProduct = widget.barBasket[thisKey];
            	    if (thisProduct.ProductNumber == 0 || typeof thisProduct.ProductNumber === 'undefined') return;
            	    console.log('thisProduct: ', thisProduct);
            	    thisProduct.ProductId = thisProduct.Id;
            	    thisProduct.ComboContent = thisProduct.ProductsList;
            	    obj.params.ProductsList.push(thisProduct);
            	});


            	// console.log('obj.params.ProductsList.length: ', obj.params.ProductsList.length);

            	// сохранение корзины товаров, если корзина не пуста
            	// if (obj.params.ProductsList.length){
            	console.log("fetch request AddProductToBasket: ", obj);

            	var response = await fetch(widget.apiUrl, {
            	    method: 'POST',
            	    // headers: {
            	    //   'Content-Type': 'application/json'
            	    // },
            	    body: JSON.stringify(obj)
            	});

            	var data = await response.json();
            	console.log("fetch result AddProductToBasket:", data);
            	if (data.error) {
            	    // Временно игнорируем ошибку бара (по просьбе Текотина). Сделано для полного отказа бара.
            	    // Может быть проблема, когда бар работает но товар не удалось добавить в корзину

            	    // включили снова 01.04.2025

            	    widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
            	    return;
            	}


            }


            // загрузка методов оплаты

            data = "";

            var obj = {
                "method_type": "widget",
                "method": "GetPaymentsList",
                "params": {
                    "BuySessionId": widget.BuySessionId,
                },
            };

            console.log("fetch request GetPaymentsList: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result GetPaymentsList:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }

            return data;


        } catch (error) {
            console.log('Catch error: ', error);
            widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-1`);
            return;
        }


    },

    requestsBeforeStep3Vipplay: async function() {

        var data = "";

        try {

            // отправляем билеты на сервер
            var obj = {
                "method_type": "widget",
                "method": "AddVIPPlaySubscriptionToBasket",

                "params": {
                    "BuySessionId": widget.BuySessionId,
                    "SubscriptionId": widget.vipPlaySubscr.type,

                }
            };



            console.log("fetch request AddVIPPlaySubscriptionToBasket: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                // headers: {
                //   'Content-Type': 'application/json'
                // },
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result AddVIPPlaySubscriptionToBasket:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }



            // загрузка методов оплаты

            data = "";

            var obj = {
                "method_type": "widget",
                "method": "GetPaymentsList",
                "params": {
                    "BuySessionId": widget.BuySessionId,
                },
            };

            console.log("fetch request GetPaymentsList: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result GetPaymentsList:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }

            return data;


        } catch (error) {
            console.log('Catch error: ', error);
            widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-2`);
            return;
        }


    },



    // пересчет высоты popup для выбранных мест Step1, и просчет пушкинской карты
    recalcSelectedSeatsPopup: function() {

        console.log('recalcSelectedSeatsPopup working ');


        var placesNum = widget.ticketsBasket.length;
        console.log('placesNum: ', placesNum);

        var totalPrice = 0;
        (widget.ticketsBasket).forEach(function(thisTicket) {
            totalPrice += parseInt(thisTicket.Price);
        });



        $('.selected_seats_popup').css('transform', 'translate3d(' + widget.popupTranslateX + 'px, ' +
            (widget.popupDefaultHeight - (widget.popupPlaceHeight * placesNum + 10 * (placesNum - 1))) /*высота строки + margin-bottom*/ +
            'px, 0px)');




        // console.log('placesNum: ', placesNum);
        // если не осталось
        if (placesNum == 0) {
            $('.selected_seats_popup').hide();
            $('.chosen_seats_selected').hide();
            // $('.chosen_seats_empty').css('opacity', '1');
            $('.chosen_seats_empty').show();
            $('button.step1_choose_seats').prop('disabled', true);
            // return;
        } else {
            $('.chosen_seats_selected').show();
            // $('.chosen_seats_empty').css('opacity', '0');
            $('.chosen_seats_empty').hide();

            $('button.step1_choose_seats').prop('disabled', false);
            $('.chosen_seats_price').text(totalPrice);
        }

        $('.chosen_seats_seat_number').text(getWordSeats(placesNum));

        // console.log('widget.ticketsBasket[0].Name: ', widget.ticketsBasket[0].Name); 

        // показ кнопки Пушкинской карты
        if ((placesNum == 1) &&
            (
                widget.ticketsBasket[0].Name == "Взрослый" ||
                widget.ticketsBasket[0].Name == "АКЦИЯ СУПЕРБУДНИ" ||
                widget.ticketsBasket[0].Name === undefined
            )

        ) {
            // console.log('show pushkin_card button', );
            $('.selected_seats_pushkin_card').removeClass('disabled');
        } else {
            // console.log('hide pushkin_card button', );
            $('.selected_seats_pushkin_card').addClass('disabled');;
        }


    },



    // всплывашка бара на добавление продукта в корзину
    showProductPopup: function($thisButton, thisProductId) {
        console.log('showProductPopup working...');
        var $barPopupWindow = $('.bar_popup_window');
        $barPopupWindow.attr('productId', thisProductId);



        // запоминаем кликнувшую кнопку
        widget.calleeBarPopupButton = $thisButton;

        // делаем объект в корзине
        if (typeof widget.barBasket[thisProductId] == 'undefined') {
            widget.barBasket[thisProductId] = {};
            widget.barBasket[thisProductId].ProductNumber = 0;
            widget.barBasket[thisProductId].Id = thisProductId;
            widget.barBasket[thisProductId].ProductPrice = 0;
            // Флаг  для обязательных товаров
            // widget.barBasket[thisProductId].ReadOnly = true;
            // сюда пишем продукты комбо
            widget.barBasket[thisProductId].ProductsList = [];
            $barPopupWindow.attr('productStatus', 'new');

        } else if (widget.barBasket[thisProductId].ProductNumber == 0) {
            // определяем новый продукт или уже был в корзине
            $barPopupWindow.attr('productStatus', 'new');
        } else {
            $barPopupWindow.attr('productStatus', 'in_basket');
        }

        $('.bar_popup_duty').empty();


        // восстанавливаем popup из шаблона и заполняем его

        if ($thisButton.attr('type') == "Товар") {
            $('.bar_popup_duty').prepend(widget.popupTemplateProduct.clone());
            console.log('widget.barBasket[thisProductId].ProductNumber: ', widget.barBasket[thisProductId].ProductNumber);

            // console.log('$thisButton.closest(.product_item_outer_wrap): ', $thisButton.closest('.product_item_outer_wrap'));
            var thisPrice = $thisButton.closest('.product_item_outer_wrap').attr('productPrice');
            widget.barBasket[thisProductId].Price = thisPrice;

            var thisGoodsName = $thisButton.closest('.product_item_outer_wrap').attr('productName');
            var thisNumber = (widget.barBasket[thisProductId].ProductNumber > 0) ? (widget.barBasket[thisProductId].ProductNumber) : 1;
            // console.log('thisGoodsName: ', thisGoodsName);
            // console.log('thisPrice: ', thisPrice);
            // console.log('thisNumber: ', thisNumber);

            $('.bar_popup_goods_descr', $barPopupWindow).html(thisGoodsName);

            $('.bar_popup_goods_name', $barPopupWindow).attr('thisPrice', thisPrice)
                .html(getWordGoods(thisNumber, thisNumber * thisPrice));
            $('.bar_popup_bottom_digit', $barPopupWindow).val(thisNumber);

            $('.bar_popup_bottom_add_button', $barPopupWindow).text("Добавить");


            if (thisNumber > 1) {
                $('.bar_popup_bottom_minus_button', $barPopupWindow).prop('disabled', false);
            } else {
                $('.bar_popup_bottom_minus_button', $barPopupWindow).prop('disabled', true);
            }

        }
        // Если комбо
        else {
            widget.showComboPopup($thisButton, thisProductId);
        }

        ($.isEmptyObject(widget.barBasket)) ? $('.bar_bottom_basket_button').text('Пропустить'): $('.bar_bottom_basket_button').text('Продолжить');

        $('.bar_popup_window').fadeIn();

    },


    // всплывашка Комбо
    showComboPopup: function($thisButton, thisProductId) {
        console.log('showComboPopup working...');

        // копируем общий шаблон
        $('.bar_popup_duty').prepend(widget.popupTemplateCombo.clone());

        // очищаем содержимое
        $('.jsFieldsetWrap').empty();


        // строим комбо из компонентов

        var thisProduct = widget.barProducts[thisProductId].Products;
        // console.log('thisProduct: ', thisProduct);
        thisProduct.forEach(function(thisComponent, thisComponentIndex) {
            // console.log('thisComponent: ', thisComponent);


            // Если radio
            if (thisComponent.MaxLimit == "1") {
                var $thisTemplate = widget.popupTemplateComboRadio.clone();

                $thisTemplate.find('.bar_popup_combo_header').text(thisComponent.Name);
                $thisTemplate.find('.jsLabelWrap').empty();

                // проход по составляющим Radio
                (thisComponent.Modifiers).forEach(function(thisModifier) {
                    // console.log('thisModifier: ', thisModifier);
                    var $thisLabel = widget.popupTemplateComboRadio.find('.combo_radio_select_group').clone();
                    // $thisLabel.find('input').val(thisModifier)
                    // имя продукта
                    $thisLabel.find('.combo_radio_text_wrap > span:first-child ').text(thisModifier.Name);
                    $thisLabel.find('input').val(thisModifier.Price)
                        .attr('name', "radio" + thisComponentIndex)
                        .attr('id', thisModifier.ID);

                    $thisLabel.find('.combo_radio_price').html(thisModifier.Price + "&nbsp;₽");


                    // если цена по умолчанию
                    if (thisModifier.DefaultProd) {
                        $thisLabel.find('input').prop('checked', true);
                        $thisTemplate.attr('thisPrice', thisModifier.Price);
                    }



                    $thisTemplate.append($thisLabel.clone());
                }) // проход по составляющим Radio

                $('.jsFieldsetWrap').append($thisTemplate);

            } // если radio

            // если Компонент с + -
            else {
                var $thisTemplate = widget.popupTemplateComboComponent.clone();

                $thisTemplate.find('.bar_popup_combo_header').text(thisComponent.Name);
                $thisTemplate.find('.jsComponentWrap').empty();
                // проход по составляющим Component
                console.log('thisComponent.Modifiers.length: ', thisComponent.Modifiers.length);
                (thisComponent.Modifiers).forEach(function(thisModifier) {

                    // console.log('thisModifier: ', thisModifier);

                    var $thisSelector = widget.popupTemplateComboComponent.find('.combo_component_wrap').clone();
                    console.log('$thisSelector: ', $thisSelector);
                    // имя продукта
                    $thisSelector.find('.combo_component_text').text(thisModifier.Name);
                    $thisSelector.find('input').attr('id', thisModifier.ID);

                    $thisSelector.find('.combo_component_price').html(thisModifier.Price + "&nbsp;₽");
                    $thisSelector.attr('thisPrice', thisModifier.Price);


                    // если цена по умолчанию
                    if (thisModifier.DefaultProd) {
                        $thisSelector.find('input').val(thisModifier.DefaultProd);
                        $thisSelector.attr('thisValue', thisModifier.DefaultProd);

                        // Если больше  1 селектора в списке, то даем уменьшать кол-во.
                        if (thisComponent.Modifiers.length > 1)
                            $thisSelector.find('.combo_button_minus').prop('disabled', false);



                        // цена всего компонента из суммы селекторов
                        var oldPrice = $thisTemplate.attr('thisPrice');
                        $thisTemplate
                            // умножаем на кол-во товара по умолчанию
                            .attr('thisPrice', parseInt(oldPrice) + parseInt(thisModifier.Price) * parseInt(thisModifier.DefaultProd))
                            .attr('thisValue', thisComponent.MaxLimit);

                        // console.log('oldPrice', oldPrice);
                        // console.log('thisModifier.Price', thisModifier.Price);
                    }



                    $thisTemplate.append($thisSelector.clone());


                }) // проход по составляющим


                $('.jsFieldsetWrap').append($thisTemplate);

            } // конец если компонент с + -



        }); // foreach проход по компонентам Combo


        widget.recalcComboPrice();



    }, // ----------------------------------------------------------------------------------------

    // нажатие +- на компоненте Комбо
    onComboComponentPlusMinusPress: function($thisButton) {

        console.log('onComboComponentPlusMinusPress');
        // console.log('$thisButton: ', $thisButton);


        var $thisComponent = $thisButton.closest('.combo_component_wrap');
        var componentValue = $thisComponent.attr('thisValue');

        // меняем цифру
        ($thisButton.hasClass('combo_button_plus')) ? componentValue++ : componentValue--;
        $thisComponent.attr('thisValue', componentValue);
        $thisButton.siblings('label').find('.combo_component_digit').val(componentValue);

        // пересчитываем кнопки
        widget.recalcComponentButtons($thisComponent);

        // если у этого компонента дошли до 0 - блокируем -
        if (componentValue == 0)
            $thisComponent.find('.combo_button_minus').prop('disabled', true);


    },

    // пересчитать товары в текущем табе
    refreshCurrentTabProducts: function() {

        // пересчитываем кол-во товаров в табе сравнивая с корзиной
        // проход по товарам таба
        $('.products_block_inner_wrap').find('.product_item_outer_wrap').each(function(thisIndex, thisItem) {
            // if ($(thisItem).attr('productType') == "Комбо") return;
            var thisProductId = $(thisItem).attr('productId');
            // если товар есть в корзине ставим его кол-во
            if ((widget.barBasket[thisProductId]) && (parseInt(widget.barBasket[thisProductId].ProductNumber) > 0)) {
                $(thisItem).find('span.product_already_in_basket')
                    .text(widget.barBasket[thisProductId].ProductNumber)
                    .show();
            }
            // иначе - гасим
            else {
                $(thisItem).find('span.product_already_in_basket').text('0').hide();
            }


        });

    },


    // пересчитать стоимость компонента в комбо
    recalcComponentButtons: function($thisComponent) {

        var $fieldset = $thisComponent.closest('fieldset');
        var minLimit = parseInt($fieldset.attr('minLimit'));
        var maxLimit = parseInt($fieldset.attr('maxLimit'));
        var fieldsetValue = $fieldset.attr('thisValue');


        var fieldsetPrice = 0,
            fieldsetValue = 0;

        // считаем сумму значений по fieldset
        $fieldset.children().each(function() {
            // console.log('children each ', $(this));
            // console.log('$(this).attr(thisValue): ', $(this).attr('thisValue'));
            // console.log('$(this).attr(thisPrice): ', $(this).attr('thisPrice'));

            if (isNaN($(this).attr('thisPrice'))) return true;
            fieldsetPrice += parseInt($(this).attr('thisValue') * $(this).attr('thisPrice'));
            fieldsetValue += parseInt($(this).attr('thisValue') * 1);

        });

        $fieldset.attr('thisPrice', fieldsetPrice)
            .attr('thisValue', fieldsetValue);

        // выбираем все компонеты, где значение > 0 , и разрешаем там кнопку "-"
        $fieldset.find('.combo_plus_minus_wrap')
            .filter(function(i, elem) {
                if ($(elem).find('.combo_component_digit').val() > 0)
                    return true
                else
                    return false;
            })
            .find('.combo_button_minus').prop('disabled', false);


        // Если набрали максимум - блокируем кнопки "+"
        if (fieldsetValue == maxLimit) {
            $fieldset.find('.combo_button_plus').prop('disabled', true);
            // разрешаем  кнопку добавить
            $fieldset.closest('.bar_popup_inner_wrap').find('.bar_popup_bottom_add_button').prop('disabled', false);

        } else {
            $fieldset.find('.combo_button_plus').prop('disabled', false);
            // блокируем кнопку добавить, т.к. не всё собрали
            $fieldset.closest('.bar_popup_inner_wrap').find('.bar_popup_bottom_add_button').prop('disabled', true);
        }

        // пересчитываем стоимость комбо
        widget.recalcComboPrice();
    },


    // При нажатии на radio внутри комбо
    onComboRadioPress: function($thisRadio) {

        var $fieldset = $thisRadio.closest('fieldset');
        $fieldset.attr('thisPrice', $thisRadio.val())
        widget.recalcComboPrice();

    },

    // Инициализация схемы зала
    initStep1: function() {

        // hallplanJson = window.hallplanJson;
        // console.log('initStep1 hallplanJson: ', hallplanJson);


        var $step1 = $('.step1');
        $('.step1').show();

        $step1.find('.film_name').text(window.hallplanJson.result.MovieInfo.Movie_name);
        $step1.find('.film_age').text(window.hallplanJson.result.MovieInfo.Age_limit);
        // Проставляем если 18+
        if (window.hallplanJson.result.MovieInfo.Age_limit == "18+") {
            $step1.find('.film_age').addClass('age_18_plus');
            // $('.warning_18_plus_wrap').fadeIn();
        }

        // форматы
        var $formatWrap = $step1.find('.hall_type_wrap');
        var $step1FormatTemplate = $step1.find('.hall_type').first().clone();
        $formatWrap.empty();

        (window.hallplanJson.result.SessionInfo.FormatsList).forEach(function(thisFormat) {
            var $thisFormatTemplate = $step1FormatTemplate.clone();
            $thisFormatTemplate.text(thisFormat).appendTo($formatWrap);
        });
        

        // подключаем сберспасибо 
        // $formatWrap.append("<span><img src='/widget/img/movie_spasibo.svg'></span>")

        $step1.find('.hall_name').text(window.hallplanJson.result.CinemaInfo.Name + ", Зал " + window.hallplanJson.result.HallInfo.Hall_name);
        $step1.find('.film_datetime').text(window.hallplanJson.result.SessionInfo.Date_string);

        // проставляем категории
        var $seatCategoriesMobile = $step1.find('.step1_seat_categories');
        var $seatCategoriesDesktop = $step1.find('.seat_types');
        var $seatCategoriesMobileInner  = $step1.find('.step1_seat_categories_duty');


        // проверяем, есть ли собачьи места (НЕ категория ) хвостик
        if (typeof window.hallplanJson.result.Prices.TypeID['1'] != "undefined")
        (window.hallplanJson.result.Prices.TypeID['1']).forEach(function(thisPlacePrice) {
        	// включаем категорию "Хвостик" 
            if (thisPlacePrice.DiscountCode == 8031){
        		$seatCategoriesMobile.find('.step1_seat_category.dog_place').css({'display': 'inline-flex'});
        	}
        });


    	(window.hallplanJson.result.PlaceTypes).forEach(function(thisPlaceType) {

            // "ID" : "76",
            // "Price" : "330",
            // "Name" : "Эконом"

            // if (window.hallplanJson.result.FlagNoShowPrice == 1)
            //    thisPlaceType.Price = "";



            // исключение для Yamaguchi
            if (thisPlaceType.ID == "141"){
        		$seatCategoriesMobile.find('.step1_seat_category.Yamaguchi').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);
        		$seatCategoriesDesktop.find('.seat_type.Yamaguchi').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);


        	}


        	else


            switch (thisPlaceType.Name) {

                // нестандартные категории мест
                case "Yamaguchi":
                    $seatCategoriesMobile.find('.step1_seat_category.Yamaguchi').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);
                    $seatCategoriesDesktop.find('.seat_type.Yamaguchi').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);
                    break;

                case "Стандарт A":
                    $seatCategoriesMobile.find('.step1_seat_category.standart1').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);
                    $seatCategoriesDesktop.find('.seat_type.standart1').css({'display': 'inline-flex'}).find('.this_cat_price').text(thisPlaceType.Price);
                    if (window.mobileVersion) {
                        $('.step1_seat_categories').css('max-height', '60px');
                        $('.step1_seat_categories_duty').css('white-space', 'normal');
                        $('.step1_seat_category').css('margin', '3px 8px 3px 2px');
                    } else {
                        $('.step1 .seat_types').css({ 'flex-wrap': 'wrap', 'max-width': '350px', 'margin-top': '-5px' });
                        $('.step1 .seat_type').css({ 'margin': '2px 8px 2px 2px', 'height': 'initial' });
                    }

                    break;

                // все остальные, стандартные категории
                default:
                	$seatCategoriesMobileInner.append(`
            		<div class="step1_seat_category" style="display: inline-flex;">
			        	<span class="step1_seat_category_circle" style="background-color: #${thisPlaceType.Color};"></span>
			        	<span class="step1_seat_category_text">${thisPlaceType.Name} <span class="this_cat_price">${thisPlaceType.Price}</span>&nbsp;₽</span>
			        </div>
			        `);
			        $seatCategoriesDesktop.append(`
			        <div class="seat_type" style="display: inline-flex;">
  						<span class="seat_type_circle" style="background-color: #${thisPlaceType.Color};"></span>
  						<span class="seat_type_text">${thisPlaceType.Name} <span class="this_cat_price">${thisPlaceType.Price}</span>&nbsp;₽</span>
  					</div>
  					`);
                	break;

            }

        });



        var thisTime = Date.now();
        console.log('Перед BuildHallPlan: ', thisTime - window.startTime, 'ms');

        // для Сумерки включаем катомные иконки 
        // if (window.hallplanJson.result.MovieInfo.Movie_name.includes("Сумерки")){
        //     widget.customSeats = true;
        // }


        if (window.hallplanJson.result.HallBranding.SourceIcon1ForAvailableSeats != ""){
            widget.customSeats = true;
            widget.customSeatsObj = window.hallplanJson.result.HallBranding;

        }

        // Если квиз - то план зада не строим 
        if (widget.buyType != "quiz") {
            BuildHallPlan();
            $(".seat_types").hide();

        } else {
            
            // отключаем типы мест
            $(".seat_types, .step1_seat_categories, .step1_zoom, .chosen_seats_empty, .parent_drag").hide();
            $(".quiz_avail_places").css('display', 'inline-flex');
            
            
            $('.quiz_hall_header').text(window.hallplanJson.result.QuizInfo.Name);
            $('.quiz_hall_text').html(window.hallplanJson.result.QuizInfo.Description);
            $('.quiz_hall_poster').attr('src', window.hallplanJson.result.QuizInfo.Cover);



            // меняем основную кнопку
            $(".step1_choose_seats").text('ЗАРЕГИСТРИРОВАТЬСЯ').attr('disabled', false);
            $(".quiz_avail_places_val").text(window.hallplanJson.result.QuizInfo.NumberAvailablePlaces);
            $(".quiz_hall_plan_wrap").show();

            // докидываем сразу 1 фейковый билет, т.к. меньше 1 не может быть
            widget.ticketsBasket.push({
                DiscountCode: "111",
                PlaceID: "32851",
                Price: 0,
                Row: 1,
                Place: 1,
            });

        }    

        // GTM
		if( !widget.bGtmUseEvents ) {
			window.dataLayer = window.dataLayer || []
			dataLayer.push({
				event: 'ecommerce_checkout_1',
				ecommerce: {
					checkout: {
						actionField: {
							step: 1,
							option: 'order'
						},
						products: [{
							id: window.hallplanJson.result.MovieInfo.id,
							name: window.hallplanJson.result.MovieInfo.Movie_name,
							category: 'Главная/Кинотеатры в ' + window.city_pred + '/' + window.hallplanJson.result.CinemaInfo.Name,
						}]
					}
				}
			});

			// GTM begin_checkout
			var arrGenresList = [];
			if(window.hallplanJson.result.MovieInfo.Genres) {
				arrGenresList = window.hallplanJson.result.MovieInfo.Genres.split(/\s*,\s*/);
			}

			var strFormatsList = "";
			if(window.hallplanJson.result.SessionInfo.FormatsList) {
				strFormatsList = window.hallplanJson.result.SessionInfo.FormatsList.join(',');
			}

			var listName = '';
			if(typeof(app) != 'undefined' && app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
			}
			var gtm_obj = {
				event: 'begin_checkout',
				ecommerce: {
					items: [{
						item_name: window.hallplanJson.result.MovieInfo.Movie_name,
						item_id: (window.hallplanJson.result.MovieInfo.MOVIE_ID_UCS ? window.hallplanJson.result.MovieInfo.MOVIE_ID_UCS : window.hallplanJson.result.MovieInfo.id),
						item_category: arrGenresList,
						item_category2: strFormatsList,
						item_category3: window.hallplanJson.result.CinemaInfo.Name,
						item_category4: window.hallplanJson.result.SessionInfo.Session_time,
						item_list_name: listName,
						index: 1,
						price: window.hallplanJson.result.SessionInfo.Price_per_session
					}]
				}
			};

			dataLayer.push(gtm_obj);
			// end: GTM begin_checkout
		} else {
			const dataToSend = {
				movieInfo: window.hallplanJson.result.MovieInfo,
				sessionInfo: window.hallplanJson.result.SessionInfo
			};
			var gtmBeginCheckoutEvent = new CustomEvent("gtm_begin_checkout", {detail: dataToSend});
			document.dispatchEvent(gtmBeginCheckoutEvent);
		}


        // Показывать или нет Пушкинскую карту
        if (window.hallplanJson.result.SessionInfo.Flag_pay_pushkin_card == "yes") {
            $('.selected_seats_pushkin_card').show();
        }


        // Если пришли из VOD покупки и покупка "только для себя"
        if (
        	((widget.vod.purchaseType) && (widget.vod.purchaseType == 1)) ||
        	(widget.buyType == "vodSochi")

        	) {
            // Убираем "выберите места"
            $('.chosen_seats_empty').text("");
            // убираем цену
            $('span.this_cat_price').text("");
            // разрешаем дальше
            $('button.step1_choose_seats').text("Продолжить").prop("disabled", false);

            // Стираем все значки ₽ (т.к. цену показывать не надо)
            $seatCategoriesDesktop.find('.seat_type_text').each(function() {
                var $thisStr = $(this);
                $thisStr.html($thisStr.html().replace(/₽/, ""));
            });
            $seatCategoriesMobile.find('.step1_seat_category_text').each(function() {
                var $thisStr = $(this);
                $thisStr.html($thisStr.html().replace(/₽/, ""));
            });
        }

        // Если директива - не показывать цену
        if (window.hallplanJson.result.FlagNoShowPrice == 1) {
            // Стираем все значки ₽ (т.к. цену показывать не надо)
            $seatCategoriesDesktop.find('.seat_type_text').each(function() {
                var $thisStr = $(this);
                $thisStr.html($thisStr.html().replace(/₽/, ""));
                $thisStr.html($thisStr.html().replace(/\d+/, ""));
            });
            $seatCategoriesMobile.find('.step1_seat_category_text').each(function() {
                var $thisStr = $(this);
                $thisStr.html($thisStr.html().replace(/₽/, ""));
                $thisStr.html($thisStr.html().replace(/\d+/, ""));
            });

            // убираем цену во всплывашках категорий мест (десткий, взрослый)
            $('.step1_choose_cat_seat_price').hide();
            $('.chosen_seats_price').hide();


            // убираем итоговую цену
            $('.chosen_seats_selected').html($('.chosen_seats_selected').html().replace(/за/, ""));
            $('.chosen_seats_roubles').hide();
        }


        // пересчитываем размер активной схемы зала
        widget.calcHallPlanSize();

    },



    // Инициализация платежного слайда
    //  Json, тип показа: "", "vipplay"
    initStep3: function(paymentsJson) {

		// GTM view_cart
		if( !widget.bGtmUseEvents ) {
			var gtm_obj = {
				event: 'view_cart',
				ecommerce: {
					items: []
				}
			};

			var arrGenresList = [];
			if (widget.buyType != "OrderFood" && widget.buyType != "barOnlyPurchase"){
				if(paymentsJson.result.MovieInfo.Genres) {
					arrGenresList = paymentsJson.result.MovieInfo.Genres.split(/\s*,\s*/);
				}
			}

			var strFormatsList = "";
			if (widget.buyType != "OrderFood" && widget.buyType != "barOnlyPurchase"){
				if(paymentsJson.result.SessionInfo.FormatsList) {
					strFormatsList = paymentsJson.result.SessionInfo.FormatsList.join(',');
				}
			}

			var listName = '';
			if(typeof(app) != 'undefined' && app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
				if(app && app.saveStorageData) app.saveStorageData('gtm-ga4-list-name', listName);
			}

			paymentsJson.result.BuyInfo.TicketsList.forEach(item => {
				gtm_obj.ecommerce.items.push({
					item_name: paymentsJson.result.MovieInfo.Movie_name,
					item_id:  (paymentsJson.result.MovieInfo.MOVIE_ID_UCS ? paymentsJson.result.MovieInfo.MOVIE_ID_UCS : paymentsJson.result.MovieInfo.id),
					item_category: arrGenresList,
					item_category2: strFormatsList,
					item_category3: paymentsJson.result.CinemaInfo.Name,
					item_category4: paymentsJson.result.SessionInfo.Session_time,
					item_list_name: listName,
					quantity: 1,
					price: item.Price
				});
			});

			paymentsJson.result.BuyInfo.BarList.forEach(item => {
				gtm_obj.ecommerce.items.push({
					item_name: item.Name,
					item_id: item.ProductId,
					item_category: ["бар"],
					item_list_name: "виджет бар",
					quantity: item.ProductNumber,
					price: item.Price
				});
			});

			if(typeof(app) != 'undefined' && app.globals) app.globals.gtm_buy_list_items = gtm_obj.ecommerce.items;

			if(typeof(dataLayer) != "undefined"){
				dataLayer.push(gtm_obj);
			}
		} else {
			var listName = '';
			if(typeof(app) != 'undefined' && app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
			}

			const gtmDataToSend = {
				ticketsList: paymentsJson.result.BuyInfo.TicketsList,
				barList:  paymentsJson.result.BuyInfo.BarList,
				movieInfo: paymentsJson.result.MovieInfo,
			};

			document.dispatchEvent(new CustomEvent("gtm_view_cart", {detail: gtmDataToSend}));

		}


        var slideType = paymentsJson.result.Suboption;

        var $step3 = $('.step3_payment');

        // Постер и информация о сеансе --------------------

        if (slideType != "VIPPlaySubscription" && widget.buyType != "OrderFood" && widget.buyType != "barOnlyPurchase") {
            $step3.find('.pay_left_col_movie_text').text(paymentsJson.result.MovieInfo.Movie_name);
            $step3.find('.pay_left_col_movie_age').text(paymentsJson.result.MovieInfo.Age_limit);
            if (paymentsJson.result.MovieInfo.Age_limit == "18+")
                $step3.find('.pay_left_col_movie_age').addClass('age_18_plus');


            // форматы
            var $formatWrap = $step3.find('.pay_left_col_format_wrap');
            var $step3FormatTemplate = $step3.find('.pay_left_col_movie_formats').clone();
            $formatWrap.empty();

            (paymentsJson.result.SessionInfo.FormatsList).forEach(function(thisFormat) {
                var $thisFormatTemplate = $step3FormatTemplate.first().clone();
                $thisFormatTemplate.text(thisFormat).appendTo($formatWrap);
            });


            // $step4.find('.pay_left_col_cinema').text(paymentsJson.result.CinemaInfo.Name);
            $step3.find('.pay_left_col_cinema').text(paymentsJson.result.CinemaInfo.Name + ", Зал " + paymentsJson.result.HallInfo.Hall_name);


            $step3.find('.pay_left_col_cinema_addr').text(paymentsJson.result.CinemaInfo.Address);

            $step3.find('.pay_left_col_cinema_date_time').text(paymentsJson.result.SessionInfo.Date_string);

            // постер
        	$step3.find('.pay_left_col_poster').css('background-image', 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(https://s1.kinoteatr.ru' + paymentsJson.result.MovieInfo.Image + ')');
        }



        if (widget.buyType == "OrderFood" || widget.buyType == "barOnlyPurchase"){

        	// блок постера
        	$step3.find('.pay_left_col_poster').css({
        		'background-image': 'url(/widget/img/popcorn_ticket.webp)',
        		'height': '154px',
        	});
        	$step3.find('.pay_left_col_movie_wrap').hide();


        	$step3.find('.pay_left_col_format_wrap').hide();

        	$step3.find('.pay_left_col_cinema_addr').hide();

        	// дата время
        	// $step3.find('.pay_left_col_cinema_date_time').show();

			// Если у нас отсутствует структура paymentsJsonTickets, которая по идее должна была остаться от
			// покупки билетов (требуется для использования тех данных при заказе бара) - то мы пробуем собрать урезанную версию данной структуры
			// из widget.reservationJson, кооторый у нас подгружен и пока еще существует
			if(typeof(paymentsJsonTickets) == 'undefined' && widget.reservationJson && widget.reservationJson.result) {
				window.paymentsJsonTickets = { result: {
					SessionInfo: {
						Date_string: widget.reservationJson.result.SessionInfo.Date_string
					},
					CinemaInfo: {
						Name: widget.reservationJson.result.CinemaInfo.Name,
						Address: widget.reservationJson.result.CinemaInfo.Address,
					},
					BuyInfo: {
						UserInfo: {
							Mail: widget.reservationJson.result?.UserMail ? widget.reservationJson.result.UserMail : "",
							Phone: widget.reservationJson.result?.UserPhone ? widget.reservationJson.result.UserPhone : "",
						}
					}
				}};
			}

        	if (widget.buyType != "barOnlyPurchase"){
        		$step3.find('.pay_left_col_cinema_date_time').text(paymentsJsonTickets.result.SessionInfo.Date_string);
        		$step3.find('.pay_left_col_cinema').text(paymentsJsonTickets.result.CinemaInfo.Name);
        		$step3.find('.pay_left_col_cinema_addr').text(paymentsJsonTickets.result.CinemaInfo.Address);
        	}

        	if (widget.buyType == "barOnlyPurchase"){

        		$step3.find('.pay_left_col_cinema').hide();


        		$step3.find('.pay_left_col_movie_text').text(`${paymentsJson.result.CinemaInfo.Name}`);
        		$step3.find('.pay_left_col_movie_wrap').show();

        		$step3.find('.pay_left_col_cinema_date_time').text('Товары необходимо самостоятельно забрать в кинобаре после оплаты');
        		$step3.find('.pay_left_col_cinema_addr').hide();
        		$step3.find('.pay_left_col_movie_age').hide();


        	}



        	// скрываем правую колонку с формой оплаты
        	$step3.find('form.pay_right_col_form').hide();

        	// временно скрываем кнопку перехода на оплату
        	// $('.jsGotoStep4').hide();

        	// скрываем выбор времени и зала (т.к. для Пушки не надо )
        	// $('.jsGotoStepPay').show();


			// показываем выбор способа получения и времени
			// генерим селекторы времени от сейчас + час
			{
			    var now = new Date();

			    $('.push_time_wrap').empty();
			    $('.push_time_wrap').append(`<div class="push_time_select active" val="${now.getTime()}">По готовности</div>`)
			    // console.log('now: ', now.getTime());
			    let minutesNow = now.getMinutes();
			    // console.log('minutesNow: ', minutesNow);
			    let minutesDelta = 0;


			    if (0 <= minutesNow && minutesNow <= 14 ) minutesDelta = 15 - minutesNow;
			    if (15 <= minutesNow && minutesNow <= 29 ) minutesDelta = 30 - minutesNow;
			    if (30 <= minutesNow && minutesNow <= 44 ) minutesDelta = 45 - minutesNow;
			    if (45 <= minutesNow && minutesNow <= 59 ) {
			      minutesDelta = 60 - minutesNow;
			    }

			    let nextDate = new Date(now.getTime() + minutesDelta * 60000);
			    let nextDateStr = nextDate.getHours() +  ":"  + (nextDate.getMinutes() < 10 ? '0' : '') + nextDate.getMinutes();
			    // console.log('nextDate = ', nextDate.getHours(), ":", (nextDate.getMinutes() < 10 ? '0' : '') + nextDate.getMinutes());

			    $('.push_time_wrap').append(`<div class="push_time_select" val="${nextDate.getTime()}">${nextDateStr}</div>`);

			    for (var n in [1,2,3,4,5,6,7,8,9,10]){
			        nextDate = new Date(nextDate.getTime() + 15 * 60000);
			        let nextDateStr = nextDate.getHours() +  ":"  + (nextDate.getMinutes() < 10 ? '0' : '') + nextDate.getMinutes();
			        $('.push_time_wrap').append(`<div class="push_time_select" val="${nextDate.getTime()}">${nextDateStr}</div>`);
			    }




				// $step3.find('.pay_right_col_form.order_food').show();

				// сразу включаем форму оплаты
				$('#payment-form').show();
				$('.jsGotoStep4').show();


			}








        }

        $step3.find('.pay_left_col_poster').show();



        if (slideType == "VIPPlaySubscription") {
            // $step3.find('.pay_left_col_movie_text').text(paymentsJson.result.MovieInfo.Movie_name);
            // включавем и в step3 и в sbp_payment (туда этот блок копируется)
			$('.pay_left_col_poster').hide();
            $('.pay_vipplay_wrap').show();
        }



        // Работа с билетами --------------------


        // Число билетов
        $step3.find('.pay_left_col_basket_tickets').text(getWordSeats(paymentsJson.result.BuyInfo.TicketsNumber));

        if (widget.buyType == "OrderFood" || widget.buyType == "barOnlyPurchase")
        	$step3.find('.pay_left_col_basket_tickets').hide();

        // Если пришли из VOD покупки и покупка "только для себя"
        if ((widget.vod.purchaseType) && (widget.vod.purchaseType == 1))
            $step3.find('.pay_left_col_basket_tickets').text(`Зал ${paymentsJson.result.HallInfo.Hall_name}`);

        // вписываем билеты
        widget.$ticketTemplate = $step3.find('.pay_left_col_basket_ticket_wrap').first().clone();
        var $ticketGroup = $step3.find('.pay_left_col_basket_ticket_group');
        $ticketGroup.empty();

        // если не квиз - то пишем список билетов 
        if (widget.buyType !== "quiz")
        (paymentsJson.result.BuyInfo.TicketsList).forEach(function (thisTicket, index) {
            // console.log('$ticketGroup: ', $ticketGroup);

            var $thisTicketTemplate = widget.$ticketTemplate.clone();
            var placeType = "";
            if (thisTicket.Name != "Взрослый") placeType = ", " + thisTicket.Name;
            $thisTicketTemplate.find('.pay_left_col_basket_ticket_rowplace').html(`Ряд ${thisTicket.Row}, Место ${thisTicket.Place}${placeType}`);

            // Если пришли из VOD покупки и покупка "только для себя"
            if (
            	((widget.vod.purchaseType) && (widget.vod.purchaseType == 1)) ||
            	(widget.buyType == "vodSochi")
            )
                $thisTicketTemplate.find('.pay_left_col_basket_ticket_rowplace').html(`Выкуп полного зала`);

            // Если есть разрешение показывать цены
            if (window.hallplanJson.result.FlagNoShowPrice != 1)
                $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisTicket.Price}&nbsp;₽`);
            else
                $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html("");

            $ticketGroup.append($thisTicketTemplate);
        });

        // $ticketGroup.append(`<div>hello world</div>`);

        if (slideType == "VIPPlaySubscription") {
            // $step3.find('.pay_left_col_movie_text').text(paymentsJson.result.MovieInfo.Movie_name);
            $step3.find('.pay_left_col_basket_tickets').html("");
            (paymentsJson.result.BuyInfo.VIPPlaySubscriptionsList).forEach(function(thisTicket, index) {
                // console.log('$ticketGroup: ', $ticketGroup);

                var $thisTicketTemplate = widget.$ticketTemplate.clone();
                $thisTicketTemplate.find('.pay_left_col_basket_ticket_rowplace').html(`${thisTicket.Name}`);

                $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisTicket.Price}&nbsp;₽`);
                $ticketGroup.append($thisTicketTemplate);
            });


        }



        // отбивка
        $ticketGroup.append($('<div class="pay_left_col_basket_divider"></div>'));





        // вписываем бар
        (paymentsJson.result.BuyInfo.BarList).forEach(function(thisProduct) {
            var $thisProductTemplate = widget.$ticketTemplate.clone();
            $thisProductTemplate.find('.pay_left_col_basket_ticket_rowplace').html(thisProduct.Name);
            $thisProductTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisProduct.ProductNumber} x ${thisProduct.Price}&nbsp;₽`);
            $ticketGroup.append($thisProductTemplate);
        });

        // отбивка
        // $ticketGroup.append($('<div class="pay_left_col_basket_divider"></div>'));


        if ((paymentsJson.result.BuyInfo.UserInfo.CardNumber) && (/\d+/.test(paymentsJson.result.BuyInfo.UserInfo.CardNumber))) {
            var cardNumberCutted = paymentsJson.result.BuyInfo.UserInfo.CardNumber;
            cardNumberCutted = cardNumberCutted.replace(/^(\d{4}).+(\d{2})$/, '$1 ** $2');
            $step3.find('.pay_left_col_basket_button.cardNumber').text(cardNumberCutted)
        } else
            $step3.find('.pay_left_col_basket_button.cardNumber').hide();

        // для Vipplay гасим карту лояльности
        if (slideType == "VIPPlaySubscription")
            $step3.find('.pay_left_col_basket_button.cardNumber').hide();

        // гасим промокод, если не надо показывать
        if (!paymentsJson.result.BuyInfo.PromocodeFlag)
            $step3.find('.pay_left_col_basket_button.promocodeButton').hide();
        else
            $step3.find('.pay_left_col_basket_button.promocodeButton').show();



        $step3.find('.pay_left_col_basket_total').html(`Итого:&nbsp;${paymentsJson.result.BuyInfo.AllSumm}&nbsp;₽`);

        $step3.find('.bar_bottom_basket_submit.jsGotoStep4').html(`Оплатить&nbsp;${paymentsJson.result.BuyInfo.AllSumm}&nbsp;₽`);

        // widget.allSum = paymentsJson.result.BuyInfo.AllSumm;
        // if (window.ApplePaySession) applePaymentRequest.total.amount = paymentsJson.result.BuyInfo.AllSumm.toString();
        // console.log('applePaymentRequest: ', applePaymentRequest);


        // Если Пионер - меняем пользовательское соглашение

        if (widget.isPioneer){
        	$step3.find('.bar_bottom_basket_agreement_link').attr('href', '/legal/');
        }



        // копируем построенную левую колонку в step_sbppayment
        $('.step_sbppayment').find('.pay_left_col').html($step3.find('.pay_left_col').html());




        // правая колонка -----------------

        //  показываем ввод ФИО
        if (widget.buyType == "vodSochi") {
        	$('.pay_right_col_form_label.fio').show();
        }


        if ((paymentsJson.result.BuyInfo.UserInfo.Mail) && ((paymentsJson.result.BuyInfo.UserInfo.Mail != "")))
            $step3.find('.jsEmailInput').val(paymentsJson.result.BuyInfo.UserInfo.Mail).siblings('.jsOk').show();
        // если не пришли данные по авторизации, пробуем найти в ранее сохраненных
        else
	        if (localStorage.getItem('Userinfo.Mail'))
	            $step3.find('.jsEmailInput').val(localStorage.getItem('Userinfo.Mail')).siblings('.jsOk').show();


        if ((typeof paymentsJsonTickets !== "undefined") && paymentsJsonTickets.result.BuyInfo.UserInfo.Mail && ((paymentsJsonTickets.result.BuyInfo.UserInfo.Mail != "")))
            $step3.find('.jsEmailInput').val(paymentsJsonTickets.result.BuyInfo.UserInfo.Mail).siblings('.jsOk').show();



        if ((paymentsJson.result.BuyInfo.UserInfo.Phone) && ((paymentsJson.result.BuyInfo.UserInfo.Phone != "")))
            $step3.find('.jsPhoneInput').val(paymentsJson.result.BuyInfo.UserInfo.Phone).trigger('input').siblings('.jsOk').show();
        // пробуем найти в ранее сохраненных
        else
        if (localStorage.getItem('Userinfo.Phone'))
            $step3.find('.jsPhoneInput').val(localStorage.getItem('Userinfo.Phone')).siblings('.jsOk').show();

        if ((typeof paymentsJsonTickets !== "undefined") &&  (paymentsJsonTickets.result.BuyInfo.UserInfo.Phone) && ((paymentsJsonTickets.result.BuyInfo.UserInfo.Phone != "")))
            $step3.find('.jsPhoneInput').val(paymentsJsonTickets.result.BuyInfo.UserInfo.Phone).trigger('input').siblings('.jsOk').show();


        // Если валентин - гасим обычный email, и включаем специальные поля валентина
        if (widget.valentine == "Valentine2022") {
            $('.pay_right_col_form_label.right_col_form_no_valentine').hide();
            $('.pay_right_col_form_label.right_col_form_valentine').show();

            // заполняем поля из ранее сохраненных
            let valentineObj = JSON.parse(localStorage.valentineObj);
            $('.jsNameInputFrom').val(valentineObj.valentine_name_from);
            $('.jsNameInputTo').val(valentineObj.valentine_name_to);
            $('.jsEmailInputFrom').val(valentineObj.valentine_email_from);
            $('.jsEmailInputTo').val(valentineObj.valentine_email_to);
            $('.jsGreetingsTo').val(valentineObj.valentine_greeting_text);

        }

        // если нужно показать доп поле 
        if (window.paymentsJson.result.isAdditionalFieldEnabled) { 
            $('.jsAdditionalFieldInput').attr('placeholder', paymentsJson.result.additionalFieldName).show();
        }




        // проходим по способам оплаты

        // делаем шаблон общей кнопки
        var $payButtonTemplate = $step3.find('.pay_right_cards_card[jsTemplatePayButton]').clone();
        $step3.find('.pay_right_cards_card[jsTemplatePayButton]').remove();

        // гасим все кнопки
        $step3.find('.pay_right_cards_card').hide();


        // включаем gpay
        // прокидываем туда цену

        // GooglePay LOCK
        //getGoogleTransactionInfoObj.totalPrice = (paymentsJson.result.BuyInfo.AllSumm).toString();

        $('#gpay_container').empty(); //Очистка кнопки
        // показываем только не для Vipplay
        if (slideType != "VIPPlaySubscription") {
            // GooglePay LOCK
            // onGooglePayLoaded(); // Добавление кнопки
        }


        if (window.ApplePaySession) { //Работаем только при интерфейсе Safari
            // показываем только НЕ для Vipplay
            if (slideType != "VIPPlaySubscription") {
                $('#applepay_container').empty(); //Очистка кнопки
                // ApplePay LOCK
                // onApplePayLoaded(); // Добавление кнопки
            }
        } else {
            $('#applepay_container').hide();
        }





        // проход по типам оплаты
        (paymentsJson.result.PaymentsList).forEach(function(thisPayment) {
            // console.log('thisPayment: ', thisPayment);
            // заполняем глоб объект
            widget.payTypeObj[thisPayment.PayType] = thisPayment;
            $('#' + thisPayment.PayType).css('display', 'inline-flex');

            // если флаг неактивен - убираем возможность нажать на кнопку
            if (thisPayment.ButtonActiveFlag != 1) {
                $('#' + thisPayment.PayType).prop('disabled', true);
            }

            // Временное отключение ненужных типов оплаты
            if (
            	(thisPayment.PayType == "PushkinCard") ||
            	(thisPayment.PayType == "SberSpasibo") ||
            	(thisPayment.PayType == "Card")
           	){
//             	$('#' + thisPayment.PayType).prop('disabled', true);
//             	$('#' + thisPayment.PayType).prop('title', 'Оплата временно недоступна');
            }
            //  конец временного отключения типов оплаты


            // Если пушкинская карта и ее выбрали в плане зала - то делаем оплату ей по умолчанию
            if ((thisPayment.PayType == "PushkinCard") && (widget.payByPuskinCard)) {
                // $('.pay_right_cards_card').removeClass('active');
                // $('#' + thisPayment.PayType).addClass('active');
				$('.pay_right_col_form_label.fio').show();
                $('#PushkinCard').trigger('click');

            }
            // Если второй вход в оплату, то сбрасываем на СБП
            if ((thisPayment.PayType == "PushkinCard") && (!widget.payByPuskinCard)) {
                // $('.pay_right_cards_card').removeClass('active');
                // $('#Card').addClass('active');
                //$('#Card').trigger('click');
                $('#SBP').trigger('click');
            }


            // если кнопка не найдена - берем из шаблона
            if ($('#' + thisPayment.PayType).length == 0) {
                var $thisButtonTemplate = $payButtonTemplate.clone();
                $thisButtonTemplate.attr('id', thisPayment.PayType)
                $thisButtonTemplate.find('.jsButtonText').text(thisPayment.ButtonName);

                $thisButtonTemplate.find('.card_discount').html(`-${thisPayment.SummSaving}&nbsp;₽`);
                if (thisPayment.PayType == "Free") {
                    $thisButtonTemplate.find('.card_discount').html(``);
                }


                $thisButtonTemplate.appendTo('.pay_right_cards_wrap');

            }

            // записываем варианты бонусов от Сбера
            if (thisPayment.PayType == "SberSpasibo") {
                widget.sberSpasiboArr = thisPayment.SpasiboList;

                // Строим шкалу
                var $spasiboScale = $('.sber_block_bonus_scale');
                $spasiboScale.empty();

                // проходим по шкале
                var showEvenOnly = false;
                if (thisPayment.SpasiboList.length > 10) showEvenOnly = true;
                (thisPayment.SpasiboList).forEach(function(thisSpasiboItem, thisIndex) {
                    if ((thisIndex % 2 == 1) && showEvenOnly) return;
                    // временно комментируем
                    // (widget.spasiboScaleItemTemplate).text(thisSpasiboItem.DiscountPercent + "%");
                    // (widget.spasiboScaleItemTemplate).clone().appendTo($spasiboScale);

                });
            }

            // если кнопка заблерена - то ставим подсказку - почему заблерена 
            if (thisPayment.ButtonActiveFlag == "0") {
                $(`#${thisPayment.PayType}`).siblings('.legend_tooltip_box').find('.legend_tooltip_text').text(thisPayment.WhyButtonIsInactive);
            }
            



        });

		// Флаг-блокировщик событий GTM. Так как инициализация способов оплаты возможна через использование click - блокируем двойной вызов события смены типа оплаты
		widget.bPayTypesActivated = true;
		widget.gtmSendPaymentInfo({payType: widget.payType})


        //  Если кнопка вариантов оплаты одна - делаем на ней клик, чтобы сделать ее варинтом по умолчанию
        let activePayButtonsCount = 0;
        $('.pay_right_cards_wrap button').each(function(index) {
            // console.log( "button id: " + $( this ).attr('id'));
            // console.log('$(this).css(display): ', $(this).css('display'));
            if ($(this).css('display') != "none")
                activePayButtonsCount++;
        });
        // console.log('activePayButtonsCount: ', activePayButtonsCount);

        // Если кнопка одна - кликаем на нее
        if (activePayButtonsCount == 1) {
            $('.pay_right_cards_wrap button').each(function(index) {
                if ($(this).css('display') != "none")
                    $(this).trigger('click');
                if ($(this).attr('id') == "Free")
                    $('.jsGotoStep4').text('Оформить');
            });

            //

        }

        // GTM
        if( !widget.bGtmUseEvents ) {
			window.dataLayer = window.dataLayer || []

			if (widget.buyType != "OrderFood" && widget.buyType != "barOnlyPurchase")
			dataLayer.push({
				event: 'ecommerce_checkout_2',
				ecommerce: {
					checkout: {
						actionField: {
							step: 2,
							option: 'order'
						},
						products: [{
							id: paymentsJson.result.MovieInfo.id,
							name: paymentsJson.result.MovieInfo.Movie_name,
							category: 'Главная/Кинотеатры в ' + window.city_pred + '/' + paymentsJson.result.CinemaInfo.Name,

						}]
					}
				}
			});
		}





    },


    // Инициализация платежного слайда
    initStep4: function(reservationJson) {


        var slideType = reservationJson.result.Suboption;

        // Если есть рекомендации - включаем vipplay_promo
        if (reservationJson.result.VIPPlayRecommendations) {
            if (reservationJson.result.VIPPlayRecommendations.length) {

                reservationJson.result.VIPPlayRecommendations.forEach(function(thisPoster) {
                    $(`<a href="${thisPoster.Url}" target="_blank" class="vipplay_promo_left_poster_href"><img class="vipplay_promo_left_poster" src="${thisPoster.Image}"></a>`).appendTo('.vipplay_promo_left_col');
                });
            }
        }



        var $step4 = $('.step4_payment');
        widget.reservationJson = reservationJson;

		// пробуем заранее прогрузить бар для Пушки, только если это покупка пушки
        if ((slideType != "VIPPlaySubscription") &&
        	(reservationJson.result.ButtonToBarInfo.Name && reservationJson.result.ButtonToBarInfo.Name != "")
        	){

			widget.loadBarProducts({
				type: 'OrderFoodPushkin',
				cinemaId: reservationJson.result.ButtonToBarInfo.CinemaId,
			});
		}

        // Постер и информация о сеансе --------------------

        if (
        	slideType != "VIPPlaySubscription" &&
        	slideType != "BuyBarProductsWithoutTickets"
        	) {

            $step4.find('.pay_left_col_movie_text').text(reservationJson.result.MovieInfo.Movie_name);
            $step4.find('.pay_left_col_movie_age').text(reservationJson.result.MovieInfo.Age_limit);

            // форматы
            var $formatWrap = $step4.find('.pay_left_col_format_wrap');
            var $step4FormatTemplate = $step4.find('.pay_left_col_movie_formats').clone();
            $formatWrap.empty();

            (reservationJson.result.SessionInfo.FormatsList).forEach(function(thisFormat) {
                var $thisFormatTemplate = $step4FormatTemplate.first().clone();
                $thisFormatTemplate.text(thisFormat).appendTo($formatWrap);
            });

            $step4.find('.pay_left_col_cinema').text(reservationJson.result.CinemaInfo.Name + ", Зал " + reservationJson.result.HallInfo.Hall_name);
            $step4.find('.pay_left_col_cinema_addr').text(reservationJson.result.CinemaInfo.Address);
            $step4.find('.pay_left_col_cinema_date_time').text(reservationJson.result.SessionInfo.Date_string);

            // постер
            $step4.find('.pay_left_col_poster').css('background-image', 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(https://s1.kinoteatr.ru' + reservationJson.result.MovieInfo.Image + ')');
            // $step4.find('.pay_left_col_poster').css('background-image', 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)))');

            // Число билетов
            $step4.find('.pay_left_col_basket_tickets').text(getWordSeats(reservationJson.result.BuyInfo.TicketsNumber));

            // вписываем билеты
            widget.$ticketTemplate = $step4.find('.pay_left_col_basket_ticket_wrap').first().clone();
            var $ticketGroup = $step4.find('.pay_left_col_basket_ticket_group');
            $ticketGroup.empty();


            (reservationJson.result.BuyInfo.TicketsList).forEach(function(thisTicket, index) {
                console.log('$ticketGroup: ', $ticketGroup);

                var $thisTicketTemplate = widget.$ticketTemplate.clone();
                var placeType = "";
                if (thisTicket.Name != "Взрослый") placeType = ", " + thisTicket.Name;
                $thisTicketTemplate.find('.pay_left_col_basket_ticket_rowplace').html(`Ряд ${thisTicket.Row}, Место ${thisTicket.Place} ${placeType}`);

                // Если разрешено писать сумму билета
                if (reservationJson.result.FlagNoShowPrice != 1)
                    $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisTicket.Price}&nbsp;₽`);
                else
                    $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html("");

                $ticketGroup.append($thisTicketTemplate);
            });

            // отбивка


            $ticketGroup.append($('<div class="pay_left_col_basket_divider"></div>'));

            // отдаем бар
            (reservationJson.result.BuyInfo.BarList).forEach(function(thisProduct) {
                var $thisProductTemplate = widget.$ticketTemplate.clone();
                $thisProductTemplate.find('.pay_left_col_basket_ticket_rowplace').html(thisProduct.Name);
                $thisProductTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisProduct.ProductNumber} x ${thisProduct.Price}&nbsp;₽`);
                $ticketGroup.append($thisProductTemplate);
            });






            $step4.find('.pay_left_col_basket_total').html(`Итого:&nbsp;${reservationJson.result.BuyInfo.AllSumm}&nbsp;₽`);

            // меняем заголовок, если надо
            // pay_right_col_thanks_text_header

            // меняем картинку
            $step4.find('.pay_right_col_thanks_qrcode_img').attr('src', "https://kinoteatr.ru" + reservationJson.result.QRCode);

            // меняем код подкупки
            $step4.find('.pay_right_col_thanks_order_number').html(reservationJson.result.ReservationID);

			if( !widget.bGtmUseEvents ) {
				// GTM если еще не отправляли
				if (!localStorage.getItem(reservationJson.result.ReservationID)) {
					// GTM
					window.dataLayer = window.dataLayer || []
					dataLayer.push({
						event: 'ecommerce_purchase',
						// тип оплаты
						payment: reservationJson.result.PayTypeName,
						dateSession: reservationJson.result.SessionInfo.Calendar_day,

						ecommerce: {
							purchase: {
								actionField: {
									id: reservationJson.result.ReservationID,
									revenue: reservationJson.result.BuyInfo.AllSumm,
									coupon: "promocode:" + reservationJson.result.Promocode + " loyaltyCard:" + reservationJson.result.UserInfo.CardNumber,
								},
								products: [{
									id: reservationJson.result.MovieInfo.id,
									name: reservationJson.result.MovieInfo.Movie_name,
									category: 'Главная/Кинотеатры в ' + window.city_pred + '/' + reservationJson.result.CinemaInfo.Name,
									price: reservationJson.result.BuyInfo.TicketsList[0].Price,
									quantity: reservationJson.result.BuyInfo.TicketsNumber,

									dimension9: reservationJson.result.SessionInfo.FormatsList.join(),
									dimension10: reservationJson.result.SessionInfo.Time,
									dimension11: reservationJson.result.CinemaInfo.Name,
								}]
							}
						}
					});

					localStorage.setItem(reservationJson.result.ReservationID, 1);

				} // if
			}


        }

        // показ экрана для Vipplay
        if (slideType == "VIPPlaySubscription") {
            // гасим инфу о фильме и QR коде
            $step4.find('.pay_left_col').hide();
            $step4.find('.pay_right_col_thanks_qrcode').hide();
            $step4.find('.pay_right_col_thanks_text').css('width', '100%');

            $step4.find('.pay_right_col_thanks_text_descr').html(`
            <a href="" class="pay_right_col_goto_vipplay" onclick="window.location.reload();">Перейти к просмотру фильма</a>
            `);
        }



		// если покупка билетов
		if (slideType != "BuyBarProductsWithoutTickets" && slideType != "VIPPlaySubscription") {
			// если есть разрешение на показ баннера бара  (обычно покупка по Пушкинской карте)
			if (reservationJson.result.ButtonToBarInfo.Name && reservationJson.result.ButtonToBarInfo.Name != ""){
				$step4.find('.right_col_push_head').text(reservationJson.result.ButtonToBarInfo.Name);
				$step4.find('.right_col_push_text').text(reservationJson.result.ButtonToBarInfo.DescriptionShort);
				$step4.find('.right_col_push_img').attr('src', reservationJson.result.ButtonToBarInfo.Image);
				$step4.find('.right_col_push_wrap').show();
			}
		}


        // показ экрана для заказа в баре
        if (slideType == "BuyBarProductsWithoutTickets") {
            // гасим инфу о фильме и QR коде
            // $step4.find('.pay_left_col').hide();
            // $step4.find('.pay_right_col_thanks_qrcode').hide();
            // $step4.find('.pay_right_col_thanks_text_descr').hide();
            // $step4.find('.pay_right_col_thanks_text').css('width', '100%');





            $step4.find('.pay_left_col_cinema').text(reservationJson.result.CinemaInfo.Name );
            $step4.find('.pay_left_col_cinema_addr').text(reservationJson.result.CinemaInfo.Address);
            $step4.find('.pay_right_col_thanks_text_descr').text('Покажите QR-код при получении товара на кассе бара, или при доставке в зал. ');
            $step4.find('.pay_right_col_thanks_text_header').text('Спасибо за покупку и приятного аппетита!');

            $step4.find('.pay_left_col_cinema_date_time').hide();
            $step4.find('.pay_left_col_movie_wrap').hide();
            $step4.find('.pay_left_col_format_wrap').hide();
            $step4.find('.pay_left_col_basket_tickets').hide();
            $step4.find('.right_col_push_wrap').hide();




            // постер
            // $step4.find('.pay_left_col_poster').css('background-image', 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(https://s1.kinoteatr.ru' + reservationJson.result.MovieInfo.Image + ')');
            // $step4.find('.pay_left_col_poster').css('background-image', 'linear-gradient(to right, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)))');
        	$step4.find('.pay_left_col_poster').css({
        		'background-image': 'url(/widget/img/popcorn_ticket.webp)',
        		'height': '154px',
        	});





            // отбивка
            // $ticketGroup.append($('<div class="pay_left_col_basket_divider"></div>'));


            // вписываем билеты
            widget.$ticketTemplate = $step4.find('.pay_left_col_basket_ticket_wrap').first().clone();
            var $ticketGroup = $step4.find('.pay_left_col_basket_ticket_group');
            $ticketGroup.empty();

            // отдаем бар
            (reservationJson.result.BuyInfo.BarList).forEach(function(thisProduct) {
                var $thisProductTemplate = widget.$ticketTemplate.clone();
                $thisProductTemplate.find('.pay_left_col_basket_ticket_rowplace').html(thisProduct.Name);
                $thisProductTemplate.find('.pay_left_col_basket_ticket_price').html(`${thisProduct.ProductNumber} x ${thisProduct.Price}&nbsp;₽`);
                $ticketGroup.append($thisProductTemplate);
            });






            $step4.find('.pay_left_col_basket_total').html(`Итого:&nbsp;${reservationJson.result.BuyInfo.AllSumm}&nbsp;₽`);

            // меняем заголовок, если надо
            // pay_right_col_thanks_text_header

            // меняем картинку
            $step4.find('.pay_right_col_thanks_qrcode_img').attr('src', "https://kinoteatr.ru" + reservationJson.result.QRCode);

            // меняем код подкупки
            $step4.find('.pay_right_col_thanks_order_number').html(reservationJson.result.ReservationID);


        }






    },




    initStepVipplay1: async function() {

        // загружаем vipplay

        var vipPlaySubscrJson = await widget.loadVipplaySubscriptions();
        if (!vipPlaySubscrJson) throw new Error("Критическая ошибка!");
        window.vipPlaySubscrJson = vipPlaySubscrJson;

        widget.BuySessionId = vipPlaySubscrJson.result.BuySessionId;

        // проход по подпискам ]


        let $subscrTemplate = $('div[templateVipplaySubsription]').clone();
        $subscrTemplate.removeAttr("templateVipplaySubsription");

        window.vipPlaySubscrJson.result.VIPPlayAvailableSubscriptions.forEach(function(thisSubscr) {

            var $thisSubscrTemplate = $subscrTemplate.clone();
            $thisSubscrTemplate.find('.vipplay_subsr_poster').attr('src', "https://kinoteatr.ru" + thisSubscr.Image);
            $thisSubscrTemplate.find('.vipplay_subsr_poster_mob').attr('src', "https://kinoteatr.ru" + thisSubscr.ImageMob);

            $thisSubscrTemplate.find('.vipplay_subscr_item_text').html(`${getWordDays(thisSubscr.Duration)}<br>${thisSubscr.Price} ₽`);
            $thisSubscrTemplate.find('.vipplay_subscr_item_text_mob').html(`Подписка<br>на ${getWordDays(thisSubscr.Duration)}<br>за ${thisSubscr.Price} ₽`);
            $thisSubscrTemplate.find('.btn_vipplay_subscr').attr('data-subscr_id', thisSubscr.id);
            $thisSubscrTemplate.find('.vipplay_poster_info_text span').text(getWordDays2(thisSubscr.Duration));

            $thisSubscrTemplate.appendTo('.vipplay_subscr_wrap');
            $thisSubscrTemplate.show();


        });





    },


    initStepVod1: async function() {

        // loadVodSessions
        var vodJson = await widget.loadVodSessions();
        if (!vodJson) throw new Error("Критическая ошибка!");
        window.vodJson = vodJson;


        // прописываем информацию о фильме
        if (window.vodJson.result.movie.cover)
            $('img.vod_poster').attr('src', window.vodJson.result.movie.cover);
        else
            $('img.vod_poster').attr('src', '/application/data/images/zero_movie.png');

        if (window.vodJson.result.movie.age)
            $('.vod_content_age').text(window.vodJson.result.movie.age);
        else
            $('.vod_content_age').hide();

        $('.vod_content_filmname').text(window.vodJson.result.movie.name);
        $('.vod_content_genre span').text(window.vodJson.result.movie.genres);



        // инициализируем календарь flatpickr
        let month = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

        widget.calendar = $(".vod_input_calendar").flatpickr({
            altInput: true,
            altFormat: "F j, Y",
            inline: true,
            dateFormat: "Y-m-d",
            "locale": "ru",
            enable: [],
            onChange: function(selectedDates, dateStr, instance) {
                // Ставим активный слой с рамкой выше текущей даты
                let $this_day = $('.flatpickr-day.selected');
                widget.vod.date = dateStr;

                $this_day.prepend(`<div class="flatpickr-thisdayborder"></div>`);
                let result = dateStr.match(/(\d+)-(\d+)-(\d+)/)
                // console.log('dateStr: ', dateStr);
                // пишем дату в селектор
                $(".vod_date_selector").text(`${parseInt(result[3])} ${month[(parseInt(result[2]) - 1)]} ${result[1]} года `);

                // закрываем селектор календаря
                widget.toggleVodCalendarSelector();

                // убираем неактивность с селектора сеансов
                $('.vod_content_col_right_selector_header_wrap.seans_selector').removeClass('disabled');

                // $(".vod_content_col_right_selector").removeClass("active");
                // $(".vod_calendar").hide();

                // отключаем кнопку далее (если включена)
                $('.jsVodGotoStep2').prop("disabled", true);


            },
        });

        // закрываем селектор кинотеатров
        widget.toggleVodCinemasSelector();

        // закрываем селектор календаря
        widget.toggleVodCalendarSelector();

        // закрываем селектор сеансов
        widget.toggleVodSeansSelector();



        // прописываем все кинотеатры

        let $cinemaTemplate = $('div[jsVodCinemaTemplate]').clone();
        $cinemaTemplate.removeAttr("jsVodCinemaTemplate");


        //  блок перечисляния для кинотетаров - обычной VOD

        if (widget.buyType == "vodSochi") {
        	$('.vod_content_col_right_selector_text.cinema').text('Выбрать зал');
        	$('.vod_cinema_search').remove();
        	//  включаем кнопку перехода к залу и отключаем кнопку перехода к выбору типа аренды зала

        }

        window.vodJson.result.cinemas.forEach(function(thisCinemaObj, thisCinemaIndex) {

            var $thisCinemaTemplate = $cinemaTemplate.clone();

            // запоняем контент
            // console.log('thisCinemaObj.name: ', thisCinemaObj.name);
            $thisCinemaTemplate.find('.combo_radio_text_wrap span').text(thisCinemaObj.name);
            $thisCinemaTemplate.attr({
                "data-cinemaname": thisCinemaObj.name,
                "data-cinemaid": thisCinemaIndex,
            });

            $thisCinemaTemplate.find('.vod_cinema_photo img').attr("src", thisCinemaObj.img);
            $thisCinemaTemplate.find('.vod_cinema_details_text').html(thisCinemaObj.address);


            let formats = '<div class="vod_cinema_format">' + thisCinemaObj.formats.split(",").join('</div><div class="vod_cinema_format">') + "</div>";

            $thisCinemaTemplate.find('.vod_cinema_format_wrap').html(formats).hide();
            $thisCinemaTemplate.find('.vod_cinema_details_map').hide();
            $thisCinemaTemplate.find('.vod_cinema_photo').hide();

            // город
            $('.vod_choose_city_text_thiscity').text(window.city);


            // если моб версия - передвигаем карту в другое место
            if (window.mobileVersion) {
                $thisCinemaTemplate.find('.vod_cinema_details_map').remove();
                $thisCinemaTemplate.find('.vod_cinema_details_rightcol').after(`
                  <div class="vod_cinema_details_map  hideinactive" id="myMap" ></div>
               `);
            }


            // запоняем аттрибуты для построения карты
            $thisCinemaTemplate.find('.vod_cinema_details_map').attr({
                "id": `maps_id${thisCinemaIndex}`,
                "data-mapsid": thisCinemaIndex,
                "data-latitude": thisCinemaObj.latitude,
                "data-longitude": thisCinemaObj.longitude,
            });

            if (widget.buyType == "vodSochi") {

            	$thisCinemaTemplate.find('.vod_cinema_details_rightcol').hide();
            	$thisCinemaTemplate.find('.combo_radio_select_group.vod').addClass('hall_selector');
            	$thisCinemaTemplate.find('.combo_radio_text_wrap').addClass('hall_selector');
            }



            $thisCinemaTemplate.appendTo('.vod_cinema_group');
            $thisCinemaTemplate.show();

        });






    },


    initStepVod2: async function() {

        // включаем preloader
        widget.showPreloader();

        // Загружаем данные по типам выкупа VOD
        var vodTypesFromSessionJson = await widget.loadVodTypes();
        if (!vodTypesFromSessionJson) throw new Error("Критическая ошибка! Остановка исполнения");

        window.vodTypesFromSessionJson = vodTypesFromSessionJson;





        // Число мест в зале
        $('.vod_purchase_type .total_places').html(`${vodTypesFromSessionJson.result.all_hall_places}&nbsp;`);

        // свободный выкуп от N мест
        // $('.vod_purchase_type.type2 .from_places span').text(`от ${vodTypesFromSessionJson.result.min_user_reserve_places} мест`);
        // гасим, если
        if (vodTypesFromSessionJson.result.types["Только для себя"].flag_show == 0)
            $('.vod_purchase_type.type1').hide();
        if (vodTypesFromSessionJson.result.types["Свободный выкуп"].flag_show == 0)
            $('.vod_purchase_type.type2').hide();
        if (vodTypesFromSessionJson.result.types["Колесо фортуны"].flag_show == 0)
            $('.vod_purchase_type.type3').hide();

        $('.vod_purchase_type.type2 .from_places span').text(`${vodTypesFromSessionJson.result.min_user_reserve_places}`);
        $('.vod_purchase_type.type2 .vod_purchase_type_content .vod_purchase_type_content_right span').text(vodTypesFromSessionJson.result.min_user_reserve_places);

        // Колесо фортуны
        $('.vod_purchase_type.type3 .vod_purchase_type_content .vod_purchase_type_content_right span').text(vodTypesFromSessionJson.result.min_hall_reserve_places);

        // Цены
        $('.vod_purchase_type.type1 .vod_purchase_type_content .price_from').html(vodTypesFromSessionJson.result.types["Только для себя"].sum + "&nbsp;₽");
        $('.vod_purchase_type.type2 .vod_purchase_type_content .price_from').html(`от&nbsp;${vodTypesFromSessionJson.result.types["Свободный выкуп"].sum}&nbsp;₽`);
        $('.vod_purchase_type.type3 .vod_purchase_type_content .price_from').html(`от&nbsp;${vodTypesFromSessionJson.result.types["Колесо фортуны"].sum}&nbsp;₽`);

    },

    // запрос подписок Vippplay
    loadVipplaySubscriptions: async function() {
        try {
            var data = "";

            // делаем запрос
            var obj = {
                "method_type": "widget",
                "method": "VIPPlaySubscriptionsList",
                "params": {
                    // "CityId": window.city_id,
                    // "MovieId": widget.vod.MovieId,
                    "SourceUrl": window.location.href,
                    "RegistrationSessionId": getCookie("k_sessionId"),
                }
            };

            console.log("fetch VIPPlaySubscriptionsList: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result VIPPlaySubscriptionsList:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }

            return (data);


        } catch (error) {
            console.log('caught error :', error);
            widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-3`);
            return;
        }

    },


    loadVodSessions: async function() {
        try {
            var data = "";

            // делаем запрос
            var obj = {
                "method_type": "widget",
                "method": "VODCinemasAndSessionsFromMovie",
                "params": {
                    "CityId": window.city_id,
                    "MovieId": widget.vod.MovieId,
                    "SourceUrl": window.location.href,
                }
            };

            if (widget.buyType == "vodSochi") {
                obj.params.Suboption = widget.suboption;
            }

            console.log("fetch requestVODSessions: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result requestVODSessions:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }

            return (data);


        } catch (error) {
            console.log('caught error :', error);
            widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-4`);
            return;
        }

    },

    loadVodTypes: async function() {
        try {
            var data = "";

            // делаем запрос
            var obj = {
                "method_type": "widget",
                "method": "VODTypesFromSession",
                "params": {
                    "MovieId": widget.vod.MovieId,
                    "SessionId": widget.vod.sessionId,
                }
            };

            console.log("fetch VODTypes: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result VODTypes:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
                // throw new Error("Критическая ошибка, исполнениие остановлено!");
            }

            return (data);


        } catch (error) {
            console.log('caught error :', error);
            widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-5`);
            return;
        }

    },







    // Пересчитать стоимость комбо при изменениях в нем
    recalcComboPrice: function($thisObject) {
        console.log('recalcComboPrice working', );

        var $thisPopup = $('.bar_popup_inner_wrap');

        var comboPrice = 0;

        $thisPopup.find('fieldset').each(function() {
            // console.log('$(this).attr(thisPrice): ', $(this).attr('thisPrice'));
            comboPrice += parseInt($(this).attr('thisPrice'));
        });


        var $bar_popup_goods_name = $thisPopup.find('.bar_popup_goods_name');
        $bar_popup_goods_name.attr('thisPrice', comboPrice);
        $bar_popup_goods_name.html(getWordGoods($thisPopup.find('.bar_popup_bottom_digit').val(), $thisPopup.find('.bar_popup_bottom_digit').val() * comboPrice));
    },

    recalcTotalBasket: function(answerType) {

        // console.log('recalcTotalBasket: ', widget.barBasket);


        var totalProducts = 0;
        var totalProductsPrice = 0;

        // проход по бару
        Object.keys(widget.barBasket).forEach(function(thisKey) {
            var thisProduct = widget.barBasket[thisKey];
            if (!(thisProduct.ProductNumber > 0)) return;
            totalProducts += parseInt(thisProduct.ProductNumber);
            totalProductsPrice += parseInt(thisProduct.Price) * parseInt(thisProduct.ProductNumber);
            // console.log('step thisProduct: ', thisProduct);
            // console.log('step totalProducts: ', totalProducts);
            // console.log('step totalProductsPrice: ', totalProductsPrice);

        });



        // проход по билетам
        var totalTickets = widget.ticketsBasket.length;
        var totalTicketsPrice = 0;

        if (widget.buyType != "quiz") {
            (widget.ticketsBasket).forEach(function (thisTicket) {
                totalTicketsPrice += parseInt(thisTicket.Price);
            });
        } 

        // console.log('totalProducts: ', totalProducts);
        // console.log('totalProductsPrice: ', totalProductsPrice);

        // function getWordTotalBasket(ticketsNum, goodsNum, price){
        // getWordTotalBasket(totalTickets, totalProducts);
        var ticketsText = getWordSeats(totalTickets);
        if (totalProducts)
            ticketsText += " и " + getWordGoodsOnly(totalProducts);

        $('.bar_bottom_basket_text').html(ticketsText);

        // Если разрешен показ цен за билеты
		var bFlagNoShowPrice = 0;
		if( window?.hallplanJson?.result ) { // данные полученные при запросе GetHallPlan
			if( typeof(window.hallplanJson.result.FlagNoShowPrice) != "undefined" ) {
				bFlagNoShowPrice = window.hallplanJson.result.FlagNoShowPrice;
			}
		} else if( window?.reservationJsonTickets?.result ) { // данные полученные при запросе GetHallPlan
			if( typeof(window?.reservationJsonTickets?.result.FlagNoShowPrice) != "undefined" ) {
				bFlagNoShowPrice = window.reservationJsonTickets.result.FlagNoShowPrice;
			}
		}

        if (bFlagNoShowPrice != 1)
            var totalPrice = parseInt(totalTicketsPrice + totalProductsPrice).toString().replace(/.{3}$/, ' $&');
        else
            var totalPrice = parseInt(totalProductsPrice).toString().replace(/.{3}$/, ' $&');

        $('.bar_bottom_basket_total_price').html(' за ' + totalPrice + '&nbsp;₽');

        // итого в нижней всплывашке бара
        $('.bar_bottom_total_basket_bottom_total').html(ticketsText);


        // блокируем кнпоку для заказа бара - если бар пустой
        if (widget.buyType == "OrderFood" || widget.buyType == "barOnlyPurchase"){
        	if (totalProductsPrice == 0){
        		$('.step2_bar').find('.bar_bottom_basket_button').attr('disabled', true);
        	} else {
        		$('.step2_bar').find('.bar_bottom_basket_button').attr('disabled', false);
        	}

        }



    },


    // удалить товар из корзины
    deleteFromBarBasket: function(thisProductId) {
        console.log('deleteFromBarBasket thisProductId: ', thisProductId);
        widget.barBasket[thisProductId] = {};
    },


    addDiscount: function(discountString, discountPrice, totalPrice, paymentId) {
        // левая колонка оплат
        var $ticketGroup = $('.pay_left_col_basket_ticket_group');


        // удаляем старую скидку, если есть
        $ticketGroup.find('.jsDiscountBlock').remove();

        // шаблон строки скидки
        var $thisTicketTemplate = widget.$ticketTemplate.clone().addClass('jsDiscountBlock');

        // если есть скидка - пишем ее
        if (discountPrice) {
            $thisTicketTemplate.find('.pay_left_col_basket_ticket_rowplace').html(discountString);
            $thisTicketTemplate.find('.pay_left_col_basket_ticket_price').html("-" + discountPrice + "&nbsp;₽");
            $ticketGroup.append($thisTicketTemplate);
        }


        // Правим "итого"
        $ticketGroup.closest('.pay_left_col_basket_wrap')
            .siblings('.pay_left_col_basket_bottom')
            .find('.pay_left_col_basket_total')
            .html(`Итого:&nbsp;${totalPrice}&nbsp;₽`);

        // если бронирование
        if (paymentId == 'Reservation')
            $('.bar_bottom_basket_submit.jsGotoStep4').html(`Забронировать`);
        else
            // правим кнопку оплатить
            $('.bar_bottom_basket_submit.jsGotoStep4').html(`Оплатить&nbsp;${totalPrice}&nbsp;₽`);


    },


    // строим нижнюю корзину билетов в баре
    buildBottomBarBasketTickets: function() {

        var $thisBasket = $('.bar_bottom_total_basket_wrap');
        $thisBasket.empty();
        // проход по билетам
        Object.keys(widget.ticketsBasket).forEach(function(thisKey) {
            var thisTicket = widget.ticketsBasket[thisKey];
            // вставка билета
            widget.basketBottomTicketTemplate.find('.bar_bottom_ticket_place').html(`Ряд ${thisTicket.Row}, Место ${thisTicket.Place}`)

            // Если разрешен показ цен
            if (window.hallplanJson.result.FlagNoShowPrice != 1)
                widget.basketBottomTicketTemplate.find('.bar_bottom_ticket_price').html(`${thisTicket.Price}&nbsp;₽`)
            else
                widget.basketBottomTicketTemplate.find('.bar_bottom_ticket_price').hide();

            $('.bar_bottom_total_basket_wrap').prepend(widget.basketBottomTicketTemplate.clone());
        });


    },

    // строим нижнюю корзину товаров в баре
    buildBottomBarBasketProducts: function() {

        var $thisBasket = $('.bar_bottom_total_basket_wrap');
        $thisBasket.empty();

        // проход по товарам
        Object.keys(widget.barBasket).forEach(function(thisKey) {
            var thisProduct = widget.barBasket[thisKey];
            if (!(thisProduct.ProductNumber > 0)) return;
            console.log('thisProduct: ', thisProduct);
            var thisType = widget.barProducts[thisProduct.Id].Type;

            // console.log('thisType: ', thisType);
            var thisTemplate = widget.basketBottomProductTemplate.clone();
            if (thisType == "Комбо")
                thisTemplate = widget.basketBottomComboTemplate.clone();

            // вставка товара
            // thisTemplate.attr("productId", thisProduct.Id);
            thisTemplate.attr("productId", thisKey);

            thisTemplate.find('.bar_bottom_product_item_text_title').text(
                widget.barProducts[thisProduct.Id].Name
            );
            thisTemplate.find('.bar_bottom_product_item_text_descr').text(
                widget.barProducts[thisProduct.Id].Description
            );
            thisTemplate.find('.bar_bottom_product_item_price').html(
                `${widget.barProducts[thisProduct.Id].Price}&nbsp;₽`
            );
            if (thisType == "Комбо") {
                thisTemplate.find('.bar_bottom_product_item_price').html(
                    `от&nbsp;${widget.barProducts[thisProduct.Id].PriceMin}&nbsp;₽`
                );
            }


            thisTemplate.find('.bar_bottom_product_plusminus_value').val(
                thisProduct.ProductNumber
            );
            thisTemplate.find('.bar_bottom_combo_item_total').text(
                thisProduct.ProductNumber
            );

            thisTemplate.find('.bar_bottom_product_item_img > img').attr('src',
                "https://s1.kinoteatr.ru" + widget.barProducts[thisProduct.Id].Img
            );

            // Если товар обязательный, то не даем изменить его кол-во меньше нужного! , или удалить.
            console.log('typeof thisProduct.ReadOnly: ', typeof thisProduct.ReadOnly);
            if (typeof thisProduct.ReadOnly != "undefined") {
                thisTemplate.find('.bar_bottom_product_item_basket_delete').remove();
                thisTemplate.find('.bar_bottom_product_minus_button').remove();
                thisTemplate.find('.bar_bottom_product_plus_button').remove();
            }



            $('.bar_bottom_total_basket_wrap').prepend(thisTemplate.clone());
        });

        // вставляем пустую корзину
        if ($('.bar_bottom_total_basket_wrap').children().length == 0) {
            $('.bar_bottom_total_basket_wrap').prepend(widget.basketEmptyTemplate.clone());
            console.log('insert empty basket');
        }


    },

    initTimeCountdown: function() {
        var timeleft = 300;
        // var timeleft = 3;
        // var timeleft = 2;

        var $thisTimeField = $('.pay_head_countdown');
        widget.downloadTimer = setInterval(function() {
            timeleft--;
            var minutes = Math.floor(timeleft / 60);
            if (minutes < 10) minutes = "0" + minutes;
            var seconds = timeleft % 60;
            if (seconds < 10) seconds = "0" + seconds;
            $thisTimeField.text(
                minutes + ":" + seconds
            );

            if (timeleft <= 0) {
                clearInterval(widget.downloadTimer);
                widget.gotoStep('step_timeisout');
            }
        }, 1000);
    },


    // экран показа заказа при оплате
    showStep4: async function(step4Object) {

    	if (typeof widget.version === 'undefined' ){
    		await widget.createDefaultObject();
    	}

        widget.loadCSSandJS();

		if( step4Object?.BuySessionId ) {
			widget.BuySessionId = step4Object.BuySessionId;
		}

        $("body").append("<div id='widget-container'></div>");
        $('#widget-container').load(`/widget/widget.html?v=${widget.version}`, async function(responseTxt, statusTxt, xhr) {


            if (statusTxt == "success") {

                // снимаем все события если были раньше
                $(document).off('.widgetEvent');
                $(window).off('.widgetEvent');

                widget.setEvents();


                var reservationJson = await widget.PayEndSendLetterOrderInfo(step4Object);
                window.reservationJsonTickets = reservationJson;
                if (typeof reservationJson === 'undefined') return;

				widget.gtmSendPurchaseInfo({OrderId: step4Object.OrderId, AllSum: (reservationJson?.result?.BuyInfo?.AllSumm ? reservationJson.result.BuyInfo.AllSumm : ""), coupon: reservationJson.result.Promocode, reservationJson})
                widget.initStep4(reservationJson);

                // если есть рекомендации - показываем экран рекомендаций
                if (reservationJson.result.VIPPlayRecommendations && reservationJson.result.VIPPlayRecommendations.length) {
                    history.pushState({ page: "step_vipplay_promo" }, "");
                    widget.gotoStep("step_vipplay_promo");
                }
                // иначе показываем экран с QR кодом
                else {
                    history.pushState({ page: "step4_payment" }, "");
                    widget.gotoStep("step4_payment");
                }

				if( typeof(ym) != "undefined" ) {
					ym(95054081,'reachGoal','bilet_buy');
					if(reservationJson?.result?.PayTypeName && /Пушкинская карта/.test(reservationJson?.result?.PayTypeName)) {
						ym(95054081, 'reachGoal', 'pushkin_card');
					}



					const tList = reservationJson?.result?.BuyInfo?.TicketsList;
					let childTicketFlag = false;
					let superComboFlag = false;
					let superBudniFlag = false;
					if(tList && Array.isArray(tList)) {
						tList.forEach(thisTicket => {
							if( thisTicket.Name == "Детский" ) {
								childTicketFlag = true;
							}
							if( thisTicket.Name == "Супербудни" ) {
								superBudniFlag = true;
							}
							if( thisTicket.Name == "СуперКомбо" ) {
								superComboFlag = true;
							}

						});
					}
					if(superBudniFlag) {
						ym(95054081, 'reachGoal', 'supervtornik');
					}
					if(superComboFlag) {
						ym(95054081, 'reachGoal', 'superkombo');
					}
                    if (childTicketFlag) {
                        ym(95054081,'reachGoal','detskiy-bilet');
                    }


				}


            }

            if (statusTxt == "error")
                alert("Ошибка 736 загрузки виджета: " + xhr.status + ": " + xhr.statusText);
        });

    },

    showSberPayment: function(url) {
        widget.loadCSSandJS();

        $("body").append("<div id='widget-container'></div>");
        $('#widget-container').load(`/widget/widget.html?v=${widget.version}`, async function(responseTxt, statusTxt, xhr) {

            if (statusTxt == "success") {
                window.onmessage = (event) => {
                    var edata = event.data;
                    if (edata && edata.status == "payOk") {
                        widget.CancelllationOrderId = false;
                        widget.showStep4({
                            BuySessionId: edata.BuySessionId,
                            OrderId: edata.orderId
                        });

                    }
                };
//                 $('iframe#iframe_id').attr('src', "/subIframe/?url=" + encodeURIComponent(url));
				$('iframe#iframe_id').attr('src', url);
                history.pushState({ page: "step_sberpayment" }, "");
                widget.gotoStep("step_sberpayment");
            }

        });
    },


    showSBPPayment: function(orderId, qrCode, orderPrice) {

        widget.loadCSSandJS();

        $("#sbp_qr").html(qrCode);
        $("#orderPrice").html(orderPrice);

        widget.gotoStep("step_sbppayment");
        var rlink = $("#sbp_qr > a").attr('href');


        if (window.mobileVersion) {
            //          $(window).off("beforeunload"); // Снимаем событие на unload страницы. Для перехода к покупке в СБП
            location.href = rlink;
            //          if(widget.CancelllationOrderId) $(window).on("beforeunload", () => {widget.CheckForPayEvent(true);}); // Восстанавливаем событие на unload страницы. Для перехода к покупке в СБП
        }

        var socket = false;
        var t1 = Date.now(); // Начальная метка времени
        var bCloseWidget = false; // Флаг закрытия окна виджета
        var errorState = false; // флаг ошибки на WebSocket
        var closedState = false; // флаг закрытия сокета
        var openedState = false; // флаг открытия сокета
        var pingerInterval = false; // ping timeout id
        var timeoutInterval = false; // timeout interval id
        var validCallbackRecived = false; // Флаг - сообщает о получении валидного ответа - закрываем сокеты и переходим на step4
        var bGotoStep4 = false; // Блокирует двойной переход на step4 при успешном ответе и закрыти сокета (в обоих случаях возможен переход на step4, поэтому допускаем это только раз)

        $(document).on('click.widgetEvent', '.jsCloseWidget', function(e) {
            bCloseWidget = true;
            if (socket && openedState && !errorState) socket.close(1000, 'Окно виджета закрыто');
        });


        // Версия с WebSocket делает ping раз в 30 секунд, ждет положительного ответа в течение widget.sbp_timeout секунд
        // если WebSocket не поддерживается - используется AJAX-версия, которая делает запрос раз в секунду

        function UseWS() {
            socket = new WebSocket("wss://" + location.host + "/ows/");

            socket.onerror = (e) => {
                errorState = true;
                console.log('WS onerror', e)

            };

            socket.onclose = () => {
                openedState = false;
                closedState = true;
                if (pingerInterval) { // отключаем пинговалку, закрываем сокет
                    clearInterval(pingerInterval);
                    pingerInterval = false;
                }
                if (timeoutInterval) { // отключаем пинговалку, закрываем сокет
                    clearInterval(timeoutInterval);
                    timeoutInterval = false;
                }
                if (errorState) { // Если ошибка в WS - используем AJAX-версию
                    UseAjax(parseInt((Date.now() - t1) / 1000));
                } else { // иначе - открывает финальное окно (там отобразится валидный или не валидный результат)
                    console.log('Date.now() - t1 < widget.sbp_timeout * 1000', Date.now() - t1, ' < ', widget.sbp_timeout * 1000);
                    if (Date.now() - t1 < widget.sbp_timeout * 1000 && !validCallbackRecived) {
                        // если сокет закрылся, время на оплату еще есть - делаем переход на UseAjax, но если оплата уже прошла - переход не требуется - надо отображать steo4
                        UseAjax(parseInt((Date.now() - t1) / 1000));
                    } else {
                        if (!bGotoStep4 && !bCloseWidget) {
                            bGotoStep4 = true;
                            widget.showStep4({ OrderId: orderId, BuySessionId: widget.BuySessionId });
                        }
                    }
                }

            };

            socket.onmessage = (message) => {
                if (message.data == 'pong') return;
                try {
                    var jsObj = JSON.parse(message.data);
                    if (jsObj.jsonrpc == '2.0' && jsObj.method && jsObj.result && (jsObj.method == 'sbp_callback' || (jsObj.method == 'sbp_check_order' && jsObj.result.status))) {
                        validCallbackRecived = true;
                        if (pingerInterval) { // отключаем пинговалку, закрываем сокет
                            clearInterval(pingerInterval);
                            pingerInterval = false;
                        }
                        if (timeoutInterval) { // отключаем пинговалку, закрываем сокет
                            clearInterval(timeoutInterval);
                            timeoutInterval = false;
                        }
                        if (jsObj.result.message && typeof(jsObj.result.message) == 'string') console.log('WS Message: ' + jsObj.result.message);
                        if (openedState && !errorState) socket.close(1000, 'WS Close: Ответ получен, сокет более не нужен');
                        if (!bGotoStep4 && !bCloseWidget) {
                            bGotoStep4 = true;
                            widget.showStep4({ OrderId: orderId, BuySessionId: widget.BuySessionId });
                        }
                    }
                } catch (error) {
                    console.log('caught error :', error);
                    if (pingerInterval) { // отключаем пинговалку, закрываем сокет
                        clearInterval(pingerInterval);
                        pingerInterval = false;
                    }
                    if (timeoutInterval) { // отключаем пинговалку, закрываем сокет
                        clearInterval(timeoutInterval);
                        timeoutInterval = false;
                    }
                    if (!closedState) socket.close(1000, 'WS Close: Ошибка доступа к сокету');
                    widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-001`);
                }
            };

            socket.onopen = function() {
                openedState = true;
                closedState = false;

                // поддерживаем WS живым, иначе отвалится по таймауту
                pingerInterval = setInterval(() => { if (openedState && !errorState) socket.send(JSON.stringify({ jsonrpc: '2.0', method: 'CheckCompleteOrder', params: { OrderId: orderId, BuySessionId: widget.BuySessionId } })); }, 30000);
                timeoutInterval = setTimeout(() => {
                    if (pingerInterval) { // отключаем пинговалку, закрываем сокет
                        clearInterval(pingerInterval);
                        pingerInterval = false;
                    }
                    if (timeoutInterval) { // отключаем пинговалку, закрываем сокет
                        clearInterval(timeoutInterval);
                        timeoutInterval = false;
                    }
                    if (openedState && !errorState) socket.close(1000, 'Время работы вышло');
                }, widget.sbp_timeout * 1000);
                socket.send(JSON.stringify({
                    jsonrpc: '2.0',
                    method: 'register_sbp_listener',
                    params: {
                        BuySessionId: widget.BuySessionId,
                        OrderId: orderId
                    }
                }));
            }
        }

        function UseAjax(initialTimeDiff = 0) {

            var t;
            var counter = 0;

            var timerLimit = widget.sbp_timeout - initialTimeDiff;


            var fn = function() {
                counter++;
                console.log('counter', counter, bCloseWidget, '(' + timerLimit + ')', '(' + ((Date.now() - t1) / 1000) + ')');
                if (bCloseWidget) {
                    if (t) clearTimeout(t);
                    return;
                }
                if (counter > timerLimit || timerLimit < parseInt((Date.now() - t1) / 1000)) {
                    if (t) clearTimeout(t);
                    if (!bCloseWidget) {
                        widget.showStep4({ OrderId: orderId, BuySessionId: widget.BuySessionId });
                    }
                    return;
                }
                $.ajax({
                        method: "POST",
                        data: JSON.stringify({
                            jsonrpc: '2.0',
                            method: 'CheckCompleteOrder',
                            params: {
                                BuySessionId: widget.BuySessionId,
                                OrderId: orderId
                            }
                        }),
                        async: true,
                        url: widget.apiUrl2,
                        dataType: "json",
                    })
                    .done(function(data) {
                        if (data && data.jsonrpc) {
                            if (data.result) {
                                if (t) clearTimeout(t);
                                if (!bCloseWidget) widget.showStep4({ OrderId: orderId, BuySessionId: widget.BuySessionId });
                            } else {
                                if (!bCloseWidget) t = setTimeout(fn, 1000);
                            }
                        }
                    })
                    .fail(function() {
                        if (!bCloseWidget) t = setTimeout(fn, 1000);
                    });
            };
            t = setTimeout(fn, 1000);

        }

        try {
            UseWS();
        } catch (e) {
            console.log('WebSocket can not be used, use Ajax');
            UseAjax();
        }

    },




    // экран показа заказа
    cancelPayment: async function(cancelObject) {

        widget.loadCSSandJS();


        $("body").append("<div id='widget-container'></div>");
        $('#widget-container').load(`/widget/widget.html?v=${widget.version}`, async function(responseTxt, statusTxt, xhr) {

            if (statusTxt == "success") {
                await widget.createDefaultObject();
                widget.setEvents();


                widget.BuySessionId = cancelObject.BuySessionId;
                widget.OrderId = cancelObject.OrderId;

                var cancelJson = {};


                try {
                    var data = "";

                    // отправляем билеты на сервер
                    var obj = {
                        "method_type": "widget",
                        "method": "OrderInfo",
                        "params": {
                            "BuySessionId": cancelObject.BuySessionId,
                            "OrderId": cancelObject.OrderId,
                        }
                    };

                    console.log("fetch request OrderInfo: ", obj);

                    var response = await fetch(widget.apiUrl, {
                        method: 'POST',
                        body: JSON.stringify(obj)
                    });

                    var data = await response.json();
                    console.log("fetch result OrderInfo:", data);
                    if (data.error) {
                        widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                        return;
                    }

                    cancelJson = data;

                    var $stepCancelPayment = $('.step_cancelPayment');

					if(cancelJson?.result?.SessionInfo?.Date_string){
						$stepCancelPayment.find('.text_cancel_payment_hallinfo').html(`
							${cancelJson.result.CinemaInfo.Name}, ${cancelJson.result.SessionInfo.Date_string}
						`);
					} else if(cancelJson?.result?.Suboption == 'BuyBarProductsWithoutTickets') {
						$stepCancelPayment.find('.text_cancel_payment_hallinfo').html(`
							${cancelJson.result.CinemaInfo.Name}, Заказ бара
						`);
					}

                    var orderSumm = "";
                    if (cancelJson.result.OrderSummRUB > 0)
                        orderSumm = `Сумма заказа: ${cancelJson.result.OrderSummRUB/100}₽, `;
                    if (cancelJson.result.OrderSummSpasibo > 0)
                        orderSumm = orderSumm + `и ${cancelJson.result.OrderSummSpasibo/100} спасибо, `;
                    if (cancelJson.result.OrderSummBonus > 0)
                        orderSumm = `Сумма заказа: ${cancelJson.result.OrderSummBonus/100} бонусов, `;

                    // Если бронирование -  сумму заказ не пишем
                    if (cancelJson.result.PayType == "Reservation")
                        orderSumm = "";


                    $stepCancelPayment.find('.text_cancel_payment_seansinfo').html(`
                     ${cancelJson.result.MovieInfo.Movie_name}, ${getWordSeats(cancelJson.result.BuyInfo.TicketsNumber)}<br>
                     ${orderSumm} номер заказа: ${cancelJson.result.ReservationID}
                  `);

                    widget.gotoStep("step_cancelPayment");


                } catch (error) {
                    console.log('caught error :', error);
                    widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-6`);
                    return;
                }




            }

            if (statusTxt == "error")
                alert("Ошибка 4738 загрузки виджета: " + xhr.status + ": " + xhr.statusText);
        });

    },


    // загрузить информацию и заказе, после оплаты
    PayEndSendLetterOrderInfo: async function(step4Object) {

        try {
            var data = "";

            // отправляем билеты на сервер
            //             var obj = {
            //                 "method_type": "widget",
            //                 "method": "PayEndSendLetterOrderInfo",
            //                 "params": {
            //                     "BuySessionId": step4Object.BuySessionId,
            //                     "OrderId": step4Object.OrderId,
            //                 }
            //             };

            var obj = {
                method: "PayEnd",
                params: {
                    BuySessionId: step4Object.BuySessionId,
                    OrderId: step4Object.OrderId,
                },
                id: 27
            };
            console.log("fetch request PayEnd: ", obj);

            var response = await fetch(widget.apiUrl2, {
                method: 'POST',
                // headers: {
                //   'Content-Type': 'application/json'
                // },
                body: JSON.stringify(obj)
            });



            var data = await response.json();
            console.log("fetch result:", data);
            if (data.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }

            console.log("fetch request PayEndGetOrderInfo: ", obj);


            var obj2 = {
                "method_type": "widget",
                "method": "PayEndGetOrderInfo",
                "params": {
                    "BuySessionId": step4Object.BuySessionId,
                    "OrderId": step4Object.OrderId,
                }
            };
            var response2 = await fetch(widget.apiUrl, {
                method: 'POST',
                // headers: {
                //   'Content-Type': 'application/json'
                // },
                body: JSON.stringify(obj2)
            });

            var data2 = await response2.json();
            console.log("fetch result PayEndGetOrderInfo:", data2);
            if (data2.error) {
                widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                return;
            }


            var updateScheduleEvent = new Event("updateSchedule");
            document.dispatchEvent(updateScheduleEvent);
            console.log('updateSchedule EVENT');
            return data2;


        } catch (error) {
            widget.gotoStep('step_errorloading', `Ошибка обработки запроса  Err-x0000`);
            return;
        }


    },

    // отправка заказа и редирект на сбер
    loadPayOrder: async function(paramObj) {



        try {
            var data = "";
            var data_payment1 = "";
            var data_payment2 = "";
            var data_payment3 = "";

            //xx1
            // отправляем билеты на сервер
            var mail = $('.jsEmailInput').val();
            var mailTo = "";

            var name = "";
            var nameTo = "";
            var textTo = "";



            if (widget.valentine == "Valentine2022") {
                mail = 		$('.right_col_form_valentine .jsEmailInputFrom').val();
                mailTo = 	$('.right_col_form_valentine .jsEmailInputTo').val();
                name = 		$('.right_col_form_valentine .jsNameInputFrom').val();
                nameTo = 	$('.right_col_form_valentine .jsNameInputTo').val();
                textTo = 	$('.right_col_form_valentine .jsGreetingsTo').val();
            }

            if (widget.buyType == "vodSochi") {
                name = 		$('.right_col_form_valentine .jsFioInput').val();
            } else if (widget.payType == "PushkinCard") {
                name = $('.pay_right_col_form_input.jsFioInput').val();
            }


            let foodOrderType = "";
          	let foodBarRow = "";
          	let foodBarPlace = "";
          	let formattedBarTime = "";
          	let BarSessionId = "";

            // если заказ еды в зал
            if (widget.buyType == "OrderFood" ) {
            	foodOrderType = "Myself";
            	foodBarRow = "";
            	foodBarPlace = "";

            	// BarSessionId = widget.foodOrder.BarSessionId;
            	BarSessionId = widget.BuySessionId;

            	// форматируем в 01.09.2023T17:30:00
            	// выбранное время в милисек

            	// let selectedTime = $('.push_time_select.active').attr('val');
            	// let localDate = new Date(parseInt(selectedTime));

            	// // если время просрочено
            	// let now = new Date();
            	// if (selectedTime < now.getTime()){
            	// 	selectedTime  = new Date(now.getTime() + 2 * 60000);
            	// 	localDate = new Date(selectedTime);
            	// }


            	// console.log('selectedTime: ', selectedTime);
            	// console.log('localDate: ', localDate);

            	// let month = localDate.getMonth()+1;
            	// if (month < 10) month = "0" + month;

            	// let day = localDate.getDate();
            	// if (day < 10) day = "0" + day;

            	// let hours = localDate.getHours()
            	// if (hours < 10) hours = "0" + hours;

            	// let minutes = localDate.getMinutes()
            	// if (minutes < 10) minutes = "0" + minutes;
            	// formattedBarTime = day  + "." + month + "." + localDate.getFullYear() + "T" + hours + ":" + minutes + ":00";

            	// console.log('formattedBarTime: ', formattedBarTime);



            	// Если выбор ручной зала и места
            	// if ($('.combo_radio_fake.delivery_type:checked').val() == "Доставка в зал"){
            	//   foodOrderType = "ToHall";
            	//   foodBarRow    = $('.jsRowNum').val();
            	//   foodBarPlace  = $('.jsPlaceNum').val();
            	//   BarSessionId  = $('.push_hall_select.active').attr('val');

            	// }

            	formattedBarTime = window.reservationJsonTickets.result.ButtonToBarInfo.DeliveryBarDateTime;
            }

            // если заказ еды в зал напрямую
            if (widget.buyType == "barOnlyPurchase") {
            	foodOrderType = "Myself";
            	BarSessionId = widget.BuySessionId;
            	formattedBarTime = "5";
            }


            var obj = {
                "method_type": "widget",
                "method": "PayOrder",
                "params": {
                    "BuySessionId": widget.BuySessionId,
                    "Phone": $('.jsPhoneInput').val(),
                    "SourceUrl": window.location.href,

                    "Mail": mail,
                    "MailTo": mailTo,

                    "Name": name,
                    "NameTo": nameTo,
                    "TextTo": textTo,

                    // добавочное поле 
                    "Additional": $('.jsAdditionalFieldInput').val(),

                    "PayType": widget.payType,
                    "DiscountCode": widget.discountCode,
                    "PaymentToken": widget.paymentToken,

                    "DeliveryBarType":      `${foodOrderType}`,
                    "DeliveryBarDateTime":  `${formattedBarTime}`,
                    "DeliveryBarSessionId": `${BarSessionId}`,
                    "DeliveryBarRow":       `${foodBarRow}`,
                    "DeliveryBarPlace":     `${foodBarPlace}`,


                    "Coords" : window.geoPosition,

                }
            };


            // Локальная функция, отображающая ошибку
            var errFunc = function(t_data) {
                if (paramObj) {
                    paramObj.applePaySession.completePayment(ApplePaySession.STATUS_FAILURE); //Показывает сообщение об ошибке оплаты
                }
                widget.gotoStep('step_errorloading', `${t_data.error.message} (Err-${t_data.error.code})`);
            };

            console.log("PayOrder request: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("PayOrder reply:", data);
            if (data.error) {
                // еслим передали paramObj - значит оплата ApplePay => вызываем нужные события
                errFunc(data);
                return;
            }

            // Встройка логики из widget.pl
            {

                if (data.result.PayType != "Reservation") {
                    var obj_payment1 = {
                        method: "PayStart",
                        params: {
                            OrderId: data.result.OrderId,
                            BuySessionId: data.result.BasketId,
                            PayType: data.result.PayType
                        }
                    };
                    widget.OrderId = data.result.OrderId;

                    if (data.result.PayType == 'PayByBonus') obj_payment1.method = 'PayEnd';
                    if (data.result.PayType == 'Promocode') obj_payment1.method = 'PayEnd';
                    if (data.result.PayType == 'Free') obj_payment1.method = 'PayEnd';

                    console.log("PayStart request: ", obj_payment1);
                    
                    // PayStart нужен для получения ссылки для перехода в сбер
                    // Когда переход в сбер не требуется - сразу выполняем PayEnd


                    var response_payment1 = await fetch(widget.apiUrl2, {
                        method: 'POST',
                        // headers: {
                        //     cookie: `k_sessionId=${getCookie("k_sessionId")}`
                        // }
                        body: JSON.stringify(obj_payment1),
                        credentials: 'include'
                    });

                    data_payment1 = await response_payment1.json();
                    console.log('PayStart reply: ', data_payment1);

                    if (data_payment1.error) {

                        console.log('PayStart.error detected. Cancel ',); 
                        
                        // если ошибка, что не удалось оплатить бонусами "спасибо", то выводим окно с предложением оплатить просто картой
                        if (data_payment1.error.flagRetryWithoutBonuses) {

                            // тут на кнопку "закрыть" (у нее класс .jsCloseWidget) повесить событие trigger click jsCancelPayment 
                            // и потом уже обычное закрытие виджета

                            $('.jsCloseWidget').on('click', function(e){
                                e.preventDefault();
                                $('.jsCancelPayment').trigger('click');
                                logger('.jsCancelPayment trigger click', $('.jsCancelPayment').length);
                            });
                            
                            // включаем окно и ждем ответа! окно вернет promise 
                            const skipSpasiboBonus_payByCard = await widget.gotoStep('step_errorloading', `(Err-2188) Списать бонусы пока не получится. Скоро всё исправим`);
                            // когда пришли сюда - Promise.resolve() уже сработал
                            if(skipSpasiboBonus_payByCard == "skipSpasiboBonus_payByCard") {
                                obj_payment1.params.skipSberSpasiboBonuses = true;
                                response_payment1 = await fetch(widget.apiUrl2, {
                                    method: 'POST',
                                    body: JSON.stringify(obj_payment1),
                                    credentials: 'include'
                                });

                                data_payment1 = await response_payment1.json();
                                console.log('PayStart(2) reply: ', data_payment1);
                            } else {
                                return;
                            }

                        }
                        


                        // еслим передали paramObj - значит оплата ApplePay => вызываем нужные события
                        if(data_payment1.error) { // повторно проверяем, так как ситуация могла поменяться при skipSpasiboBonus_payByCard
                            errFunc(data_payment1);
                            return;
                        }
                    }

                    if (data_payment1.result.QrCode) {

                        widget.showSBPPayment(data.result.OrderId, data_payment1.result.QrCode, data_payment1.result.OrderPrice);
                        if (data_payment1.result.OrderId) widget.SetOrderCancelEventData(data_payment1.result.OrderId);
                        return;
                    }

                    if (!data_payment1.result.PayUrl && data.result.PayType != "PayByBonus" && data.result.PayType != "ApplePay" && data.result.PayType != "Promocode" && data.result.PayType != "Free") {
                        errFunc({ error: { message: "Платежный шлюз не вернул ссылку для оплаты", code: 2133 } });
                        return;
                    }


                    if (data.result.PayType == "ApplePay" || (data.result.PayType == "GooglePay" && data_payment1.result.PayUrl == ":google:")) {
                        console.log('2й шаг');
                        var obj_payment2 = {
                            "method": "PayEnd",
                            "params": {
                                OrderId: data.result.OrderId,
                                BuySessionId: data.result.BasketId,
                            }
                        };

                        var response_payment2 = await fetch(widget.apiUrl2, {
                            method: 'POST',
                            body: JSON.stringify(obj_payment2)
                        });

                        data_payment2 = await response_payment2.json();

                        if (data_payment2.error) {
                            // еслим передали paramObj - значит оплата ApplePay => вызываем нужные события
                            errFunc(data_payment2);
                            return;
                        }
                    }

                    // Финальный этап тоже через Мишу делаем
                    // получаем данные заказа для отображения

                    {
                        var obj_payment3 = {
                            method_type: "widget",
                            method: "PayOrderEnd",
                            params: {
                                OrderId: data.result.OrderId,
                                BuySessionId: data.result.BasketId,
                                PayType: data.result.PayType,
                                PayUrl: data_payment1.result.PayUrl ? data_payment1.result.PayUrl : undefined
                            }
                        };

                        var response_payment3 = await fetch(widget.apiUrl, {
                            method: 'POST',
                            body: JSON.stringify(obj_payment3)
                        });

                        data_payment3 = await response_payment3.json();
                        if (data_payment3.error) {
                            // еслим передали paramObj - значит оплата ApplePay => вызываем нужные события
                            errFunc(data_payment3);
                            return;
                        }
                    }

                }

            }
            ///// End: Встройка логики из widget.pl

            // еслим передали paramObj - значит оплата ApplePay => вызываем нужные события
            if (paramObj) {
                paramObj.applePaySession.completePayment(ApplePaySession.STATUS_SUCCESS); // Показывает сообщение об успешности оплаты
            }



            //  Варианты оплаты
            //  id="Card" id="SberSpasibo" id="Reservation" id="PayByBonus" id="PayType_1"
            var thisPayId = $('.pay_right_cards_card.active').attr('id');

            if (widget.payType == "ApplePay") thisPayId = "ApplePay";
            if (widget.payType == "GooglePay") thisPayId = "GooglePay";


            // Если тип оплаты "бронирование" или оплата бонусами  - переход на финальный экран

            //                         alert("thisPayId = " + thisPayId);
            //             alert("data.result.PayUrl = " + data.result.PayUrl);
            // console.log('thisPayId: ', thisPayId);
            // console.log('data_payment1.result.PayUrl: ', data_payment1.result.PayUrl);


            if ((thisPayId == "Reservation") ||
                (thisPayId == "PayByBonus") ||
                (thisPayId == "Free") ||
                (thisPayId == "Promocode") ||
                (thisPayId == "ApplePay") ||
                (thisPayId == "GooglePay" && (typeof(data_payment1.result.PayUrl) == 'undefined' || data_payment1.result.PayUrl == ':google:'))
            ) {
                // грузим финальную информацию о заказе с QR кодом
                var reservationJson = data_payment3 ? data_payment3 : data;
                widget.initStep4(reservationJson);
                history.pushState({ page: "step4_payment" }, "");
                widget.gotoStep("step4_payment");
                return;
            }
            // Если тип оплаты за деньги
            else {
                // делаем редирект по присланной ссылке
                //                 alert("do redirect to " + data.result.PayUrl);

                //                 window.location.href = data.result.PayUrl + "&utm_referrer=";

                widget.showSberPayment(data_payment1.result.PayUrl + "&utm_referrer=");
                if (data.result.OrderId) widget.SetOrderCancelEventData(data.result.OrderId);
                return;
            }



        } catch (error) {
            console.log('Catch error: ', error);
            //                   alert('Catch (error): ' +  JSON.stringify(error));
            widget.gotoStep('step_errorloading', `Ошибка доступа (Err-4003)`);
            return;
        }


    },

    // проверка input на ошибки
    checkForError: function($thisField) {
        if ($thisField.val() == "") {
            $thisField.addClass('error');
            $thisField.siblings('.jsOk').hide();
            $thisField.siblings('.jsError').show();
            return 1;
        } else {
            if ($thisField.hasClass('jsEmailInput') && (!validateEmail($('.jsEmailInput').val()))) {
                $thisField.addClass('error');
                $thisField.siblings('.jsOk').hide();
                $thisField.siblings('.jsError').show();
                return 1;
            }

            $thisField.removeClass('error');
            $thisField.siblings('.jsOk').show();
            $thisField.siblings('.jsError').hide();
            return 0;
        }
    },

    isErrorInPersonalData: function() {

        // проверяем заполненность полей
        var checkFio   = widget.checkForError($('.jsFioInput'));
        var checkPhone = widget.checkForError($('.jsPhoneInput'));
        var checkEmail = widget.checkForError($('.jsEmailInput'));

        //  Для Сочи проверяем еще и ФИО
        if (widget.buyType == "vodSochi" || widget.payType == "PushkinCard"){
        	if (checkFio || checkPhone || checkEmail)
        	    return true;
        	else
        	    return false;
        }

        if (checkPhone || checkEmail)
            return true;
        else
            return false;

    },


    showPreloader: function() {
        $('.step_preloader').fadeIn(200, function() {
            // гасим step который предыдущий
            if ($('.layout:visible').not('.step_preloader').length)
                $('.layout:visible').not('.step_preloader').fadeOut(200);
        });
    },


    // пересчитываем размер div для карты зала в моб версии
    calcHallPlanSize: function() {

        // считаем высоту блока для плана зала: берем высоту окна и минус все блоки
        var header_h = $('.film-header-wrap').outerHeight();
        console.log('header_h', header_h);
        var seatcat_h = $('.step1_seat_categories').outerHeight();
        console.log('seatcat_h', seatcat_h);
        var bottom_h = $('.bottom_block_wrap').outerHeight();
        console.log('bottom_h', bottom_h);

        var bodyStyles = window.getComputedStyle(document.body);
        var safeAreaTop = bodyStyles.getPropertyValue('--safe-area-inset-top');
        var safeAreaBottom = bodyStyles.getPropertyValue('--safe-area-inset-bottom');

        // console.log('bodyStyles.getPropertyValue(--safe-area-inset-top): ', safeAreaTop);
        // console.log('bodyStyles.getPropertyValue(--safe-area-inset-bottom): ', safeAreaBottom);

        var iosPadding = 0;
        if (isIOS && !isIOS_12) {
            // iosPadding = 90;
        }
        // alert("iosPadding", iosPadding);

        // var parentDragHeight = $(window).height() -  ( header_h + seatcat_h + bottom_h + iosPadding);
        // alert("parentDragHeight:" + parentDragHeight);

        // расчет размера центрального блока с планом зала
        if (window.mobileVersion) {
            $('.parent_drag').css('height', `calc( ${ $(window).height() -  ( header_h + seatcat_h + bottom_h + iosPadding) }px`);
            console.log('set .parent_drag height: ', $(window).height() - (header_h + seatcat_h + bottom_h + iosPadding));
            console.log('$(window).height() -  ( header_h + seatcat_h + bottom_h + iosPadding): ');


            // if (isIOS_12)
            $('#ios12_layer').css('height', `calc( ${ $(window).height() -  ( header_h + seatcat_h + bottom_h + iosPadding) }px`);
        }

    },


    // Установка события отмены заказа в случае, если виджет закрыт без оплаты
    SetOrderCancelEventData: function(OrderId) {
        widget.CancelllationOrderId = OrderId;
        //       $(window).on("beforeunload", () => {widget.CheckForPayEvent(true);});
    },

    // Событие при закрытии виджета. Отправляем проверку на предмет оформлен заказ или нет
    // Если заказ не оформлен - пытаемся снять резерв, чтобы у пользователей была возможность Забронировать эти места,
    // а не ждать пока бронь снимется по таймауту. Резльтата выполнения не дожидаемся. Если не оплачено - снимем бронь по таймауту.
    CheckForPayEvent: function(bUseSendBeacon = false) {
        if (widget.CancelllationOrderId) {
            var json_data = JSON.stringify({ jsonrpc: '2.0', method: 'CheckConfirmOrder', params: { OrderId: widget.CancelllationOrderId } });
            var data_sended = false;
            if (bUseSendBeacon) {
                data_sended = navigator.sendBeacon(widget.apiUrl2 + '&beacon=1', json_data);
            }
            if (!data_sended) {
                $.ajax({
                    method: "POST",
                    data: json_data,
                    async: true,
                    url: widget.apiUrl2,
                    dataType: "json",
                });
            }
            widget.CancelllationOrderId = false;
            $(window).off("beforeunload");
        }
    },


    // расстановка событий
    setEvents: function() {



        // События Step TimeOut     --------------------------------------------
        $(window).on('resize.widgetEvent', function(e) {

                if (window.mobileVersion)
                    widget.calcHallPlanSize();

            }),

            // вернуться к выбору мест
            $(document).on('click.widgetEvent', '.jsReturnToStep1', function(e) {

                // включаем preloader
                widget.showPreloader();

                // снимаем draggable
                if (!isIOS_12)
                    interact('.draggable').draggable(false);

                // снимаем все события
                $(document).off('.widgetEvent');
                $(window).off('.widgetEvent');

                var jsSberSliderPointer = document.getElementById("jsSberSliderPointer");
                if (jsSberSliderPointer) {
                    document.getElementById("jsSberSliderPointer").removeEventListener("touchstart", touch2Mouse);
                    document.getElementById("jsSberSliderPointer").removeEventListener("touchmove", touch2Mouse);
                    document.getElementById("jsSberSliderPointer").removeEventListener("touchend", touch2Mouse);
                }

                // удаляем контейнер
                $("#widget-container").remove();
                // запускаем widget заново
                console.log('restart widget with widget.ucsSessionId: ', widget.ucsSessionId);     
                window.flagWidgetExist = false;
                widget.initWidget(widget.ucsSessionId);

            });



        // Глобальные События      --------------------------------------------

        // Глобальное событие: перемещение по истории -> back/next
        $(window).on('popstate.widgetEvent', function(e) {
            // alert('popstate ' + e.originalEvent.state);
            console.log(`popstate event state: `, e.originalEvent.state);
            var thisState = e.originalEvent.state.page;
            // alert(e.originalEvent.state.page);
            switch (thisState) {
                case 'step1':
                    widget.gotoStep('step1');
                    clearInterval(widget.downloadTimer);
                    // сброс что покупка по пушкинской карте
                    widget.payByPuskinCard = false;
                    $('.bar_pushkin').css('display', 'none');
                    break;

                case 'step2_bar':
					widget.bPayTypesActivated = false;
                    widget.gotoStep('step2_bar');
                    clearInterval(widget.downloadTimer);

                    break;
                case 'step3_payment':
                    widget.gotoStep('step3_payment');
                    break;
                case 'step4_payment':
                    widget.gotoStep('step4_payment');
                    break;
                case 'step_sberpayment':
                    widget.gotoStep('step_sberpayment');
                    break;
                case 'step_sbppayment':
                    widget.gotoStep('step_sbppayment');
                    break;
                case 'step_vod1':
                    widget.gotoStep('step_vod1');
                    break;
                case 'step_vod2':
                    widget.gotoStep('step_vod2');
                    break;
                case 'step_vipplay1':
                    widget.gotoStep('step_vipplay1');
                    break;

            }

        });




        // Глобальное событие: крестик -  показать экран закрыть виджет
        $(document).on('click.widgetEvent', '.jsShowStepClose', function(e) {
            console.log('.jsShowStepClose event ');
            $(".step_close").fadeIn(300);
        });


        // Глобальное событие: Закрыть виджет
        $(document).on('click.widgetEvent', '.jsCloseWidget', function(e) {
            // снимаем все события
            $(document).off('.widgetEvent');
            $(window).off('.widgetEvent');
			widget.closeFlag = true;

            // снимаем draggable
            if (!isIOS_12)
                interact('.draggable').draggable(false);

            $("#widget-container").fadeOut(function() {
                $("#widget-container").remove();
            });

            // снимаем защиту от повторного запуска
            window.flagWidgetExist = false;

            // Проверка на статус заказа при закрытии виджета
            if (widget.CancelllationOrderId) widget.CheckForPayEvent();
        });


        // Глобальное событие: отменить покупку
        $(document).on('click.widgetEvent', '.jsCancelPayment', async function(e) {

            console.log('jsCancelPayment clicked');
            // включаем preloader
            widget.gotoStep('step_preloader');


            try {
                console.log('debug1');
                var data = "";

                // отправляем билеты на сервер

                var obj_pre = {
                    "method": "PayCancel",
                    "params": {
                        "BuySessionId": widget.BuySessionId,
                        "OrderId": widget.OrderId,
                    }
                };

                // Отмена заказа
                var response_pre = await fetch(widget.apiUrl2, {
                    method: 'POST',
                    body: JSON.stringify(obj_pre)
                });
                var data_pre = await response_pre.json();
                if (!data_pre) {
                    widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-4001`);
                }
                if (data_pre.error) {
                    widget.gotoStep('step_errorloading', `${data_pre.error.message} (Err-${data_pre.error.code})`);
                    return;
                }



                //             // отправка письма об отмене, если раньше не отправляли - перенесли на cron payment system
                //                 var obj = {
                //                     "method_type": "widget",
                //                     "method": "PayCancel",
                //                     "params": {
                //                         "BuySessionId": widget.BuySessionId,
                //                         "OrderId": widget.OrderId,
                //                     }
                //                 };
                //
                //                 console.log("fetch request PayCancel: ", obj);
                //
                //                 var response = await fetch(widget.apiUrl, {
                //                     method: 'POST',
                //                     body: JSON.stringify(obj)
                //                 });
                //
                //                 var data = await response.json();
                //                 console.log("fetch result PayCancel:", data);
                //                 if (data.error) {
                //                     widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                //                     return;
                //                 }

                // Если отменили успешно
                // меняем надпись и кнопку
                var $stepCancelPayment = $('.step_cancelPayment');
                $stepCancelPayment.find('.jsCloseWidget').hide();
                $stepCancelPayment.find('.jsCancelPayment').hide();
                $stepCancelPayment.find('.text_close_window').html('Ваша покупка отменена');
                $stepCancelPayment.find('.jsFinalButton').show();

				widget.gtmSendRefundInfo({OrderId: widget.OrderId});

                // Обновляем расписание после отмены на случай, если список сеансов изменился
                var updateScheduleEvent = new Event("updateSchedule");
                var paymentCancelledEvent = new Event("paymentCancelled");
                document.dispatchEvent(updateScheduleEvent);
                document.dispatchEvent(paymentCancelledEvent);
                console.log('updateSchedule EVENT');


                // выключаем preloader
                widget.gotoStep('step_cancelPayment');


            } catch (error) {
                console.log('catch error: ', error);
                widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-4000`);
                return;
            }





        });





        // Глобальное событие: гасить всплывашки, если не попали в них
        $(document).on('click.widgetEvent', function(event) {
            var $target = $(event.target);

            // гасим всплывашку о выбранных местах
            if (!$target.closest('.selected_seats_popup').length && $('.selected_seats_popup').is(":visible")) {
                $('.selected_seats_popup').fadeOut('fast');
            }

            // гасим виджета, если кликнули мимо него
            if (!$target.closest('.widget-content').length) {
                // console.log('click outside of widget event, target', $target);
                // console.log('$target.closest(\'.widget-content\'): ', $target.closest('.widget-content'));
                $('.jsShowStepClose').trigger('click');
            }


        });



        // Закрыть всплывашку "закрыть виджет"
        $(document).on('click.widgetEvent', '.jsHideStepClose', function(e) {
            $(".step_close").hide();
        });



        // События Step Agreement    --------------------------------------------

        // checkbox согласен
        $(document).on('click.widgetEvent', '#agreement_text_check', function() {
            $('.purple_button.goToStep1').toggleClass('disabled');
        });

        // Переходим к шагу 1
        var step_AgreementButtonPressed = false;

        $(document).on('click.widgetEvent', '.purple_button.goToStep1', function() {
            if ($(this).hasClass('disabled')) return
            else {
                if (!step_AgreementButtonPressed) {
                    step_AgreementButtonPressed = true;

                    $('.step_agreement').fadeOut('',
                        // включаем preloader, если экран еще не построился
                        function() {
                            if (!widget.flagHallPlanLoaded)
                                $('.step_preloader').fadeIn();
                        });
                    history.pushState({ page: "step1" }, "title 1");

                    // widget.gotoStep('step1');
                }
            }
        });

        // $(document).on('resize', function(){
        //  alert('resize event');
        // });



        // События Step1 - выбор мест   --------------------------------------------

        // Закрыть всплывашку 18+
        $(document).on('click.widgetEvent', '.warning_18_plus_wrap', function(e) {
            $(this).closest('.warning_18_plus_wrap').animate({
                    right: '-=150px',
                    opacity: 0
                },
                400,
                function() {
                    // что делаем после скрытия
                    if (!window.mobileVersion) {

                        $(this).prevAll('.warning_18_plus_wrap').not('[jspopuptemplate]')
                            // берем внутренний объект, иначе размеры считаются с нижним отступом
                            .animate({ top: `+=${$(this).find('.warning_18_plus').outerHeight(true)}px` }, 400);
                    } else {
                        $(this).prevAll('.warning_18_plus_wrap').not('[jspopuptemplate]')
                            // берем внутренний объект, иначе размеры считаются с нижним отступом
                            .animate({ top: `-=${$(this).find('.warning_18_plus').outerHeight(true)}px` }, 400);

                    }

                    $(this).remove();

                });
        });



        // закрыть экран ограничение 5 билетов
        $(document).on('click.widgetEvent', '.jsCloseLimit5TicketsScreen', function(e) {
            $(".step_limit5tickets").fadeOut(300);
        });


        // удалить этот элемент во всплывашке
        $(document).on('click.widgetEvent', '.selected_seats_popup_cross', function(e) {
            // e.stopPropagation();
            $(this).parents('.selected_seats_popup_this_seat').fadeOut('fast', function() {
                // Удаляем из корзины
                var thisId = $(this).closest('.selected_seats_popup_this_seat').attr('PlaceId');

                // console.log('thisId: ', thisId);
                // эмулируем клик на месте, чтобы снять выделение
                // именно клик удаляет товар из корзины
                SVG.find('g[data-placeID="' + thisId + '"]').fire('click');


                widget.recalcSelectedSeatsPopup();
                $(this).remove();
            });

        });

        // нажали "купить по Пушкинской карте" на плане зала
        $(document).on('click.widgetEvent', '.selected_seats_pushkin_card', function(e) {

            if ($(this).hasClass('disabled')) {
                widget.showStep1Warning("Пушкинская карта", `Для покупки по Пушкинской карте необходимо выбрать только один взрослый билет. Товары бара будут недоступны.`);
                return;
            }

            widget.payByPuskinCard = true;
            // клик на обычную покупку
            $('.step1_choose_seats').trigger('click');

            // включаем пушкинский слой бара
            $('.bar_pushkin').css('display', 'flex');


        });



        // показать всплывашку выбранные места
        $(document).on('click.widgetEvent', '.chosen_seats_selected .chosen_seats_seat_number', function(e) {
            // Считаем высоту
            // важно ставить появление первым, иначе не считает правильно
            // console.log('.chosen_seats_seat_number woking ', );

            var $selected_seats_popup_wrap = $('.selected_seats_popup_wrap');
            $selected_seats_popup_wrap.empty();

            widget.popupWidth = $('.selected_seats_popup').outerWidth();
            widget.popupDefaultHeight = 530;
            if (window.mobileVersion) widget.popupDefaultHeight = event.clientY - 50;

            var placesNum = (widget.ticketsBasket).length;

            // var placeHeight = $('.selected_seats_popup_this_seat').first().height();
            widget.popupPlaceHeight = 32;
            if (window.mobileVersion) widget.popupPlaceHeight = 26;


            // положение мыши - левое смещение окна  - ширина popup/2
            widget.popupTranslateX = event.clientX - $('.widget-content').position().left - (widget.popupWidth / 2) - 10;

            // положение мыши - ширина окна/2
            if (window.mobileVersion)
                widget.popupTranslateX = event.clientX - widget.popupWidth / 2;

            // console.log('placeHeight: ', placeHeight);
            console.log('event.clientX: ', event.clientX);
            console.log('widget.popupTranslateX: ', widget.popupTranslateX);
            // console.log('event.clientY: ', event.clientY);


            $('.selected_seats_popup').css('transform', 'translate3d(' + widget.popupTranslateX + 'px, ' +
                (widget.popupDefaultHeight - (widget.popupPlaceHeight * placesNum + 10 * (placesNum - 1))) /*высота строки + margin-bottom*/ +
                'px, 0px)');

            // проходим по местам корзины и наполняем popup
            (widget.ticketsBasket).forEach(function(thisTicket) {
                var $thisSeatTemplate = widget.popUpSeatTemplate.clone();
                $thisSeatTemplate.find('.selected_seat_info').html(`Ряд ${thisTicket.Row}, Место ${thisTicket.Place}`);

                // категория билета
                if (typeof thisTicket.Name == 'undefined') thisTicket.Name = "Взрослый";
                $thisSeatTemplate.find('.selected_seat_info_cat').html(` &#8213; ${thisTicket.Name}`);

                // Если можно показывать цену
                if (window.hallplanJson.result.FlagNoShowPrice != 1)
                    $thisSeatTemplate.find('.selected_seat_price').html(`Цена ${thisTicket.Price}&nbsp;₽`);
                else
                    $thisSeatTemplate.find('.selected_seat_price').hide();

                $thisSeatTemplate.attr('placeID', thisTicket.PlaceID);
                $thisSeatTemplate.appendTo($selected_seats_popup_wrap);
            });

            $('.selected_seats_popup').fadeIn();

            e.stopPropagation();
        });



        // Кнопка "купить", или переход в бар по пушкинской карте  - переход на Step2
        var flagOwlCarouselBuilt = false;

        $(document).on('click.widgetEvent', '.step1_choose_seats', async function(e) {
            widget.recalcTotalBasket();


            // проверка на места без бырок
            if (!window.hallplanJson.result.IsHoleInSeatsEnabled){
	            for ( var thisPlace of widget.ticketsBasket) {
                    console.log('[click.widgetEvent] thisPlace: ', thisPlace);
	    	        let foundBadPlace = checkBadPlace(thisPlace);
	        	    // console.log('foundBadPlace: ', foundBadPlace);

	              if (foundBadPlace) {
	              	widget.showStep1Warning("Ошибка в выборе мест", `Пожалуйста, выбирайте соседние места и с промежутком не менее двух мест`);
	              	return;
	              }
	            }
            }



            // проверяем, что в корзине не только детские билеты
            let adultTicketFound = false;
            (widget.ticketsBasket).forEach(function(thisTicket) {
            	if (thisTicket.Name != "Детский")   adultTicketFound = true;
            });

            if (!adultTicketFound
                && widget.buyType != "vodSochi"
                && widget.buyType != "quiz"
            ) {
              widget.showStep1Warning(
                "Детский билет ",
                `Покупка билета с категорией «Детский» возможна только при наличии в заказе билета любой другой категории`,
              );
              return;
            }



			if( typeof(ym) != "undefined" ) {
				ym(95054081,'reachGoal','bilet_kupit');
			}
			if( widget.bGtmUseEvents ) {
				document.dispatchEvent(new CustomEvent("gtm_click_button_bilet_kupit", {detail: {}}));
			}

            // Если VOD и Свободный выкуп - то показываем предупреждение
            if ((widget.vod.purchaseType) && (widget.vod.purchaseType == 2)) {
                if (widget.ticketsBasket.length < window.vodTypesFromSessionJson.result.min_user_reserve_places) {
                    widget.showStep1Warning("Свободный выкуп зала",
                        `Для продолжения покупки вам необходимо выбрать не менее  ${window.vodTypesFromSessionJson.result.min_user_reserve_places} мест в зале `);
                    return;
                }
            }

            // сбрасываем корзину бара
            widget.barBasket = {};
            widget.recalcTotalBasket();
            // widget.recalcRecomendedGoods();

            // проверяем, есть ли CombinationTicket в корзине
            let isCombinationTicket = false;
            (widget.ticketsBasket).forEach(function(thisTicket) {
                if (thisTicket.FlagCombinationTicket && thisTicket.FlagSkipOnlineBar == 'да') isCombinationTicket = true;
            });

            console.log('isCombinationTicket: ', isCombinationTicket);


            // Если бар не загрузился почему-то, или есть билет  Кинобранч
            if (widget.bar.error || isCombinationTicket) {
                console.log('widget.bar.error skip bar');

                // включаем preloader
                widget.showPreloader();

                var paymentsJson = await widget.requestsBeforeStep3();
                window.paymentsJson = paymentsJson;


                if (typeof paymentsJson === 'undefined') {
                    widget.gotoStep('step_errorloading', "Ошибка 9317. Попробуйте купить билеты позднее");
                    return;
                }

                widget.initTimeCountdown();
                widget.initStep3(paymentsJson);
                history.pushState({ page: "step3_payment" }, "");
                widget.gotoStep('step3_payment');


            }

            // Если бар пока пустой - ждем дальше
            else if ($.isEmptyObject(widget.bar.result)) {

                // включаем preloader
                widget.showPreloader();

                console.log('widget.barProducts is empty, waiting...');
                // повторно жмем на дальше
                setTimeout(function() {
                    $('.step1_choose_seats').trigger('click');
                }, 300);
            }
            // Если бар загрузился - переход на бар
            else {
                history.pushState({ page: "step2_bar" }, "");
                // строим рекомендованные товары
                widget.buildRecomendedProducts();

                widget.gotoStep('step2_bar');

                // добавляем картинки в карусель (иначе дергалась при инициализации)
                if (!flagOwlCarouselBuilt) {

                    widget.owl_images.forEach(function(thisBanner) {
                        if (thisBanner.BannersURL != "")
                            widget.owl.trigger('add.owl.carousel', `<a href="${thisBanner.BannersURL}" target="_blank"><img src="${thisBanner.Img}" alt="Карусель"></a>`);
                        else
                            widget.owl.trigger('add.owl.carousel', `<img src="${thisBanner.Img}" alt="Карусель">`);
                        // console.log('add.owl.carousel slide: ', thisBanner.Img);
                    })

                    widget.owl.trigger('refresh.owl.carousel');
                    flagOwlCarouselBuilt = true;
                }

            }
        });



        // переход в бар после покупки по Пушке
        $(document).on('click.widgetEvent', '.right_col_push_buton', async function(e) {


            console.log('.right_col_push_buton clicked');


			if( typeof(ym) != "undefined" ) {
				ym(95054081,'reachGoal','bilet_kupit');
			}

			widget.buyType = "OrderFood";

			// сбрасываем билеты
			widget.ticketsBasket = [];

            // сбрасываем корзину бара
            widget.barBasket = {};
            widget.recalcTotalBasket();
            // widget.recalcRecomendedGoods();

            // Если бар не загрузился почему-то
            if (widget.bar.error) {
                console.log('widget.bar.error skip bar');
                
                widget.gotoStep('step_errorloading', `Не удалось загрузить товары бара`);

            }

            // Если бар пока пустой - ждем дальше
            else if ($.isEmptyObject(widget.bar.result)) {
            	console.log('widget.barProducts is empty, waiting...');

                // включаем preloader
                widget.showPreloader();

                // // повторно жмем на дальше
                // setTimeout(function() {
                //     $('.step1_choose_seats').trigger('click');
                // }, 300);
            }
            // Если бар загрузился - переход на бар
            else {
            	console.log('barProducts loaded. Redirect to bar page ');
                history.pushState({ page: "step2_bar" }, "");
                // строим рекомендованные товары
                // widget.createPopupTemplates({createType: "noClear"});
                widget.buildRecomendedProducts();

                widget.gotoStep('step2_bar');

                // добавляем картинки в карусель (иначе дергалась при инициализации)
                if (!flagOwlCarouselBuilt) {

                    widget.owl_images.forEach(function(thisBanner) {
                        if (thisBanner.BannersURL != "")
                            widget.owl.trigger('add.owl.carousel', `<a href="${thisBanner.BannersURL}" target="_blank"><img src="${thisBanner.Img}" alt="Карусель"></a>`);
                        else
                            widget.owl.trigger('add.owl.carousel', `<img src="${thisBanner.Img}" alt="Карусель">`);
                        // console.log('add.owl.carousel slide: ', thisBanner.Img);
                    })

                    widget.owl.trigger('refresh.owl.carousel');
                    flagOwlCarouselBuilt = true;
                }

            }
        });




        // Zoom in / Zoom out
        $(".jsZoomIn").click(function() {
            SVG(".global_group").fire('zoomIn');
        });

        $(".jsZoomOut").click(function() {
            console.log('.jsZoomOut clicked');
            SVG(".global_group").fire('zoomOut');
        });





        // События Step2 - бар  --------------------------------------------

        // Включить/выключить  blur версию  продукта бара
        $(document).on('click.widgetEvent', '.product_info_icon_wrap, .product_info_blur_close', function() {
            // $(this).siblings('.product_name_blur_descr').toggle();
            $(this).closest('.product_item_outer_wrap').toggleClass("blured");
        });



        // клик на меню бара
        $(document).on('click.widgetEvent', '.bar_menu_top_single_item', function() {
            console.log('bar_menu_top_single_item');


            var oldIndex = $('.bar_menu_top_single_item.active').index();
            console.log('oldIndex: ', oldIndex);

            // удаляем карусель, т.к. она виснет при переключении табов. Ниже заново создаем
            if (oldIndex == 0)
                widget.owl.trigger('destroy.owl.carousel');

            // сохраняем текущее состояние
            widget.barTabs[oldIndex] = $('.products_block_inner_wrap').html();



            // переключаем tab
            $('.bar_menu_top_single_item').removeClass('active');
            $(this).addClass('active');


            // загружаем содержимое tab
            $('.products_block_inner_wrap').html(widget.barTabs[$(this).index()]);
            widget.currentMenuIndex = $(this).index();
            widget.currentMenuId = $(this).attr('data-link');

            // пересчитать кол-во товаров в tab
            widget.refreshCurrentTabProducts();

            // скролим в начало списка продуктов
            $('.products_block_scroll').animate({ scrollTop: 0 }, 0);

            // для таб 0 переинициализируем карусель (перестроится сама)

            if ($(this).index() == 0)
                widget.owl = $(".widget-owl").owlCarousel({
                    items: 1,
                    loop: true,
                });

        });


        // клик на продукт бара
        $(document).on('click.widgetEvent', '.product_add_button', function() {

            var thisId = $(this).closest('.product_item_outer_wrap').attr('productId');
            var thisType = $(this).closest('.product_item_outer_wrap').attr('productType');
            console.log('product_add_button', thisId);
            widget.showProductPopup($(this), thisId);
        });



        // закрыть popup продукта бара
        $(document).on('click.widgetEvent', '.bar_popup_bottom_close', function() {
            $('.bar_popup_window').fadeOut();
        });


        // +- на popup продукта бара
        $(document).on('click.widgetEvent', '.bar_popup_bottom_plus_button, .bar_popup_bottom_minus_button', function() {
            var thisDigit = $('.bar_popup_bottom_digit').val();
            var productStatus = $('.bar_popup_window').attr('productStatus');
            console.log('productStatus: ', productStatus);

            // Если на +
            if ($(this).hasClass('bar_popup_bottom_plus_button')) {
                $('.bar_popup_bottom_digit').val(++thisDigit);
                if (thisDigit == 5 ){
                	$(this).prop('disabled', true);
                }
                $('.bar_popup_bottom_minus_button').prop('disabled', false);
            }

            // Если на -
            if ($(this).hasClass('bar_popup_bottom_minus_button')) {
                $('.bar_popup_bottom_digit').val(--thisDigit);
                $('.bar_popup_bottom_plus_button').prop('disabled', false);

                if ((thisDigit == 1) && (productStatus == 'new')) {
                    $('.bar_popup_bottom_minus_button').prop('disabled', true);
                }
                if (thisDigit == 0) {
                    $('.bar_popup_bottom_add_button').text('Удалить');
                    $('.bar_popup_bottom_minus_button').prop('disabled', true);
                }

            }

            $('.bar_popup_goods_name').html(
                getWordGoods(thisDigit, thisDigit * $('.bar_popup_goods_name').attr('thisPrice'))
            );


            // $('.bar_popup_bottom_digit').val(thisDigit)
        });


        // плюс и минус в квизе 
        $(document).on('click.widgetEvent', '.quiz_plus_button, .quiz_minus_button', function () {
            var thisDigit = $(".quiz_bottom_digit").val();
            console.log('quiz plus_minus pressed ');

            // Если на +
            if ($(this).hasClass("quiz_plus_button")) {
              $(".quiz_bottom_digit").val(++thisDigit);
                if (
                    thisDigit == window.hallplanJson.result.QuizInfo.MaximumNumberOfTickets || 
                    thisDigit == window.hallplanJson.result.QuizInfo.NumberAvailablePlaces
                ) {
                    $(this).prop("disabled", true);
                }
                $(".quiz_minus_button").prop("disabled", false);
                
                // докидываем в корзину фейковый билет 
                widget.ticketsBasket.push({
                    DiscountCode: "111",
                    PlaceID: "32851",
                    Price: 0,
                    Row: 1,
                    Place: 1,
                });

            }

            // Если на -
            if ($(this).hasClass("quiz_minus_button")) {
              $(".quiz_bottom_digit").val(--thisDigit);
              $(".quiz_plus_button").prop("disabled", false);

              if (thisDigit == 1) {
                $(".quiz_minus_button").prop("disabled", true);
              }
                widget.ticketsBasket.pop();

            }

            
        });



        // кнопка "добавить" во всплывашке продукта бара
        $(document).on('click.widgetEvent', '.bar_popup_bottom_add_button', function() {
            console.log("bar_popup_bottom_add_button working...");

            var $thisPopup = $('.bar_popup_inner_wrap');


            var thisProductId = $(this).closest('.bar_popup_window').attr("productId");

            var thisProductNumber = $(this).closest('.bar_popup_window').find('.bar_popup_bottom_digit').val();

            console.log('thisProductId: ', thisProductId);

            widget.barBasket[thisProductId].ProductNumber = thisProductNumber;
            widget.barBasket[thisProductId].Price = $thisPopup.find('.bar_popup_goods_name').attr("thisPrice");
            widget.barBasket[thisProductId].Id = thisProductId;


            // прописываем число товаров в карточке - для продукта. Для комбо добавляем.

            var oldProductNumber = parseInt((widget.calleeBarPopupButton).siblings('.product_already_in_basket').text()) || 0;
            (widget.calleeBarPopupButton).siblings('.product_already_in_basket')
                .text(thisProductNumber)
                .toggle(
                    (thisProductNumber > 0) ? true : false
                );

            // Записываем заказ combo в корзину
            if (widget.calleeBarPopupButton.attr('type') == 'Комбо') {
                console.log('Сбор комбо для корзины', );
                (widget.calleeBarPopupButton).siblings('.product_already_in_basket').text(oldProductNumber + parseInt(thisProductNumber));



                $thisPopup.find('fieldset').each(function() {
                    var $thisFieldSet = $(this);
                    // Если radio компонент
                    if ($thisFieldSet.attr("MinLimit") == 1) {
                        // выбранный id
                        var obj = {
                            ModifierId: $thisFieldSet.find('input:checked').attr('id'),
                            ModifierNumber: 1
                        };
                        (widget.barBasket[thisProductId].ProductsList).push(obj);
                    }
                    // если селекторы
                    else {
                        $thisFieldSet.find('input.combo_component_digit').each(function() {
                            // console.log('basket combo input: ', $(this));
                            if ($(this).val() > 0) {
                                var obj = {
                                    ModifierId: $(this).attr('id'),
                                    ModifierNumber: parseInt($(this).val()),
                                };
                                (widget.barBasket[thisProductId].ProductsList).push(obj);
                            }

                        });

                    } // else
                }); // fieldset each



                // перезаписываем комбо во временный товар, чтобы следующее комбо пошло с нуля
                {
                    var i = 1;
                    while (widget.barBasket["tmp_" + thisProductId + "_" + i] != undefined) i++;
                    var tmpId = "tmp_" + thisProductId + "_" + i;
                    widget.barBasket[tmpId] = widget.barBasket[thisProductId];

                    // если был вызов из рекомендованных - вписываем число комбо и цену комбо напрямую
                    if (widget.calleeBarPopupButton.hasClass('bar_recomend_good_plus')){
                    	console.log('вызов из рекомендованных - пишем кол-во товара и цену  ', );

                    	widget.calleeBarPopupButton.siblings('label').find('input')
                    	.val(widget.barBasket[thisProductId].ProductNumber)
                    	.attr('goodPrice', widget.barBasket[thisProductId].Price);

                    	// разрешаем кнопку минус
                    	widget.calleeBarPopupButton.siblings('.bar_recomend_good_minus').attr('disabled', false);

                		widget.recalcRecomendedGoods();
                    }


                    // очищаем старый объект комбо
                    widget.barBasket[thisProductId] = {};
                    widget.barBasket[thisProductId].ProductNumber = 0;
                    widget.barBasket[thisProductId].Price = 0;
                    widget.barBasket[thisProductId].Id = thisProductId;
                    widget.barBasket[thisProductId].ProductsList = [];


                }

            } // if (widget.calleeBarPopupButton.attr('type') == 'Комбо')



            console.log('widget.barBasket: ', widget.barBasket);

            // переписываем нижнюю строку
            widget.recalcTotalBasket();


            // закрыть
            $('.bar_popup_window').fadeOut();



        });


        // +- на комбо компоненте (одном из пунктов)  бара
        $(document).on('click.widgetEvent', '.combo_button_minus, .combo_button_plus', function() {
            widget.onComboComponentPlusMinusPress($(this));
        });


        // клик на radio на комбо
        $(document).on('change.widgetEvent', '.combo_radio_fake', function(event) {

        	// если нажатие на радио - смену типа доставки в зал
        	if ($(this).attr('name') == "delivery_method" &&  $(this).val() == "Доставка в зал"){
        		console.log('Выбрана "доставка в зал" ', );

        		// скрываем панели выбора метода доставки
        		$('.push_method_wrap.select_method').hide();
        		$('.push_method_wrap.select_time').hide();
        		// блокируем кнопку продолжить (т.к. надо выбрать ряд и место)
        		// $('.jsGotoStepPay').attr('disabled', 'true');

        		$('.jsGotoStepBack').show();



        		// узнаем список залов
        		// выбранное время в селекторе
        		var selectedTime = $('.push_time_select.active').attr('val');
        		// генерим запрос к беку
        		var obj = {
        		    "method_type": "widget",
        		    "method": "GetHallsInCinemaInDateTime",
        		    "params": {
        		        "Cinema_ID": widget.reservationJson.result.ButtonToBarInfo.CinemaId,
        		        "DeliveryBarUnixDateTime": `${Math.floor(selectedTime / 1000)}`,
        		    }
        		};

        		console.log("ajax request GetHallsInCinemaInDateTime", obj);

        		$.ajax({
        		    method: "POST",
        		    data: JSON.stringify(obj),
        		    url: widget.apiUrl,
        		    dataType: "json"
        		}).done(function(data) {

        		    console.log('ajax reply GetHallsInCinemaInDateTime: ', data);

        		    if (data.error) {
        		    	console.log('data.error in reply!!! ', );
        		        // widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
        		        // Передаем в объект ошибку, и дальшее будем ее обрабатывать
        		        // widget.bar = data;
        		        // widget.createPopupTemplates();
        		        return;
        		    }

        		    $('.push_hall_wrap').empty();
        		    (data.result.HallsList).forEach(function(thisHall, index) {
	        		    $('.push_hall_wrap').append(`<div class="push_hall_select ${(index == 0 ) ? 'active' : ''}" val="${thisHall.SessionId}">Зал ${thisHall.Name}</div>`)
        		    });




        		}).fail(function() {
        		    alert('Error 2736! Не удалось загрузить json!');
        		});



        		// включаем выбор зала рядя и места
        		$('.push_method_wrap.select_hall').show();
        		$('.push_method_wrap.select_row').show();
        		$('.push_method_wrap.select_place').show();



        		return;
        	}

            widget.onComboRadioPress($(this));
        });


        // клик на "2 билета и 3 товара" внизу бара
        $(document).on('click.widgetEvent', '.bar_bottom_basket_block', function(event) {
            // строим наполнение для блока бара
            if (widget.buyType == "quiz") {
                return;    
            } 
            
            widget.buildBottomBarBasketTickets();
            widget.buildBottomBarBasketProducts();

            // ставим фокус на 1 таб
            $('.bar_bottom_total_menu_item').removeClass('active');
            $('.bar_bottom_total_menu_item').first().addClass('active');




            $('.bar_bottom_total_container_bg').fadeIn();
            $('.bar_bottom_total_inner').slideDown();


        });


        // закрыть нижнее окно "корзина подробности" с товарами и билетами
        $(document).on('click.widgetEvent', '.bar_bottom_total_basket_close', function(event) {

            // пересчитать кол-во товаров в tab
            widget.refreshCurrentTabProducts();

            $('.bar_bottom_total_inner').slideUp();
            $('.bar_bottom_total_container_bg').fadeOut();
        });

        // удалить товар из корзины: показать окно с удалением
        $(document).on('click.widgetEvent', '.bar_bottom_product_item_basket_delete', function(event) {
            $(this).closest('.bar_bottom_product_wrap').find('.bar_bottom_product_item_delete').fadeIn('fast').css('display', 'flex');
        });

        // отмена удаления
        $(document).on('click.widgetEvent', '.bar_bottom_product_item_delete_button.jsCancel', function(event) {
            $(this).closest('.bar_bottom_product_wrap').find('.bar_bottom_product_item_delete').fadeOut('fast');
        });

        // подтверждение  удаления
        $(document).on('click.widgetEvent', '.jsSubmitDelete', function(event) {
            event.preventDefault();
            event.stopPropagation();

            var $thisProduct = $(this).closest('.bar_bottom_product_wrap');
            widget.deleteFromBarBasket($thisProduct.attr('productId'));
            // пересчитать итого корзины - и вернуть
            $('.bar_bottom_total_basket_bottom_total').html(widget.recalcTotalBasket());
            // удалить блок
            $thisProduct.remove();
            // проверяем, если пустой - ставим заглушку
            if ($('.bar_bottom_total_basket_wrap').children().length == 0)
                $('.bar_bottom_total_basket_wrap').prepend(widget.basketEmptyTemplate.clone());

        });

        // минус на нижнем "итого" бара
        $(document).on('click.widgetEvent', '.bar_bottom_product_minus_button, .bar_bottom_product_plus_button', function(event) {
            var $thisValueObj = $(this).parent().find('.bar_bottom_product_plusminus_value');
            var thisValue = $thisValueObj.val();
            var thisProductId = $(this).closest('.bar_bottom_product_wrap').attr("productId");

            if ($(this).hasClass('bar_bottom_product_minus_button')) thisValue--
            else thisValue++;


            if (thisValue == 0)
                $(this).parent().siblings('.bar_bottom_product_item_basket_delete').trigger('click');
            else {
                $thisValueObj.val(thisValue);
                // пишем в корзину
                widget.barBasket[thisProductId].ProductNumber = thisValue;
                widget.recalcTotalBasket();
            }


        });

        // клик на табе во нижней всплывашке бара
        $(document).on('click.widgetEvent', '.bar_bottom_total_menu_item', function(event) {
            $('.bar_bottom_total_menu_item').removeClass('active');
            $(this).addClass('active');

            if ($(this).text() == "Товары") widget.buildBottomBarBasketProducts();

            if ($(this).text() == "Билеты") widget.buildBottomBarBasketTickets();
        });


        // "Продолжить" на итого бара, переход к step3
        $(document).on('click.widgetEvent', '.bar_bottom_basket_button', async function(event) {

        	// если заказ еды, и никчего не выбрали - не даем идти дальше
        	if ((widget.buyType == "OrderFood") && ($.isEmptyObject(widget.barBasket))){
        		return;
        	}

            // включаем preloader
            widget.showPreloader();


            var paymentsJson = await widget.requestsBeforeStep3();

            // if (typeof paymentsJson === 'undefined'){
            //    widget.gotoStep('step_errorloading', "Ошибка 2317. Попробуйте купить билеты позднее");
            //    return;
            // };
            window.paymentsJson = paymentsJson;

            // если покупка билетов - сохраняем данные во времнном объекте
            if (widget.buyType != "OrderFood"){
            	window.paymentsJsonTickets = paymentsJson;
            }


            widget.initTimeCountdown();
            widget.initStep3(paymentsJson);

            // GTM
			if( !widget.bGtmUseEvents ) {
				window.dataLayer = window.dataLayer || [];
				var gtmResultData = false;
				if (paymentsJson && paymentsJson.result && paymentsJson.result.BuyInfo && paymentsJson.result.BuyInfo.BarList) {
					if (Array.isArray(paymentsJson.result.BuyInfo.BarList) && paymentsJson.result.BuyInfo.BarList.length > 0) {
						gtmResultData = true;
					}
				}

				window.dataLayer.push({
					event: 'widjet.popcorn',
					eventCategory: 'widjet',
					eventLabel: gtmResultData
				});
			}


            history.pushState({ page: "step3_payment" }, "");
            widget.gotoStep('step3_payment');



        });

        // Клик на back step2, step3
        $(document).on('click.widgetEvent', '.bar_top_menu_arrow_wrap.jsToStep1, .bar_top_menu_arrow_wrap.jsToStep2, .vod_step2_backarrow', function(e) {
            //  все действия в обработчике popstate
            // console.log('bar_top_menu_arrow_wrap clicked: ', $(this));
            history.back();
        });

        // Закрыть рекомендованные товары
        $(document).on('click.widgetEvent', '.bar_recomend_close', function(e) {
            $('.bar_recomend').fadeOut();
        });

        // добавить в рекомендованых товарах
        $(document).on('click.widgetEvent', '.bar_recomend_good_total_button', function(e) {
            // сохраняем товары в корзину

            $('.bar_recomend_good_input').each(function() {

            	var $this = $(this);


                // если это комбо
                if ($this.closest('.product_item_outer_wrap').attr('producttype') == "Комбо"){
                	console.log('this type:  КОМБО ', );
                	return;
                }

                console.log('Add recomended product to basket: ', $(this));

                var productID = $(this).attr('goodId');
                // делаем объект в корзине
                if (typeof widget.barBasket[productID] == 'undefined') {
                    widget.barBasket[productID] = {};
                    widget.barBasket[productID].Id = productID;
                    widget.barBasket[productID].ProductPrice = $(this).attr('goodPrice');
                    widget.barBasket[productID].Price = $(this).attr('goodPrice');
                }

                widget.barBasket[productID].ProductNumber = $(this).val();

                if ($(this).attr('goodType') == "обязательный")
                    widget.barBasket[productID].ReadOnly = true;
            });

            // пересчитываем корзину
            widget.recalcTotalBasket();

            $('.bar_recomend').fadeOut();
        });

        // + и - на рекомендованных товарах
        $(document).on('click.widgetEvent', '.bar_recomend_good_minus, .bar_recomend_good_plus', function(e) {
            // console.log('plus/minus clicked : ', $(this) );

            var $thisInput = $(this).siblings('label').find('input.bar_recomend_good_input');
            var thisValue = parseInt($thisInput.val());

            // FlagMaxNumEqTickets: "1" - если флаг установлен то не даем больше чем кол-во билетов
            // если не установлен, то смотрим на MaxNum: "10"
            // FlagMinNumEqTickets: "1" - если флаг установлен то не даем меньше чем кол-во билетов
            // если не установлен, то смотрим на MinNum: "5"

            // если минус
            if ($(this).hasClass('bar_recomend_good_minus')) {
                if (thisValue > 0)
                    $thisInput.val(--thisValue);
                if (thisValue == 0)
                    $(this).prop('disabled', true);
                // Если нельзя снижать меньше чем число товаров в корзине
                if (($thisInput.attr("FlagMinNumEqTickets") == "1") && (thisValue <= widget.ticketsBasket.length))
                    $(this).prop('disabled', true);

                // Если нельзя снижать меньше чем константа
                if (($thisInput.attr("FlagMinNumEqTickets") == "0") && (thisValue <= $thisInput.attr("MinNum")))
                    $(this).prop('disabled', true);

                // разрешаем добавлять
                if (($thisInput.attr("FlagMaxNumEqTickets") == "1") && (thisValue < widget.ticketsBasket.length))
                    $(this).siblings('button').attr('disabled', false);

                if (($thisInput.attr("FlagMaxNumEqTickets") == "0") && (thisValue < $thisInput.attr("MaxNum")))
                    $(this).siblings('button').attr('disabled', false);


            }
            // Если плюс
            if ($(this).hasClass('bar_recomend_good_plus')) {


            	// если это комбо - то открываем вcплывашку комбо
            	if ($(this).closest('.product_item_outer_wrap').attr('producttype') == "Комбо"){
            		console.log('this type:  КОМБО ', );

            		var thisId = $(this).closest('.product_item_outer_wrap').attr('productId');
            		var thisType = $(this).closest('.product_item_outer_wrap').attr('productType');

            		// стираем это комбо из корзины, т.к. нет управления разными комбо
            		Object.keys(widget.barBasket).forEach(function(thisKey) {
            		    var thisProduct = widget.barBasket[thisKey];
            		    if (thisProduct.Id == thisId){
            		    	console.log('found this Combo in basket: deleting... ', );
            		    	widget.barBasket[thisKey].ProductNumber = 0;
            		    }
            		});





            		console.log('product_add_button', thisId);
            		widget.showProductPopup($(this), thisId);

            		return;
            	}

                $thisInput.val(++thisValue);
                // разрешаем вычитать
                $(this).siblings('button').attr('disabled', false);

                // Если нельзя повышать больше чем число товаров в корзине
                if (($thisInput.attr("FlagMaxNumEqTickets") == "1") && (thisValue >= widget.ticketsBasket.length))
                    $(this).prop('disabled', true);

                // Если нельзя повышать больше чем константа
                if (($thisInput.attr("FlagMaxNumEqTickets") == "0") && (thisValue >= $thisInput.attr("MaxNum")))
                    $(this).prop('disabled', true);

            }

            widget.recalcRecomendedGoods();

            // правим корзину, переписываем число товаров


        });






        // События Step3 - оплата  --------------------------------------------


        // клик по карте оплаты
        $(document).on('click.widgetEvent', '.pay_right_cards_card', function(event) {
            $('.pay_right_cards_card').removeClass('active');
            $(this).addClass('active');

            // Вписываем скидку
            var thisId = $(this).attr('id');
            widget.payType = $(this).attr('id');

			if(widget.bPayTypesActivated) widget.gtmSendPaymentInfo({payType: widget.payType});

            if (widget.payTypeObj && widget.payTypeObj[thisId]) {
                widget.discountCode = widget.payTypeObj[thisId].DiscountCode;

                widget.addDiscount(widget.payTypeObj[thisId].ButtonName,
                    widget.payTypeObj[thisId].SummSaving,
                    widget.payTypeObj[thisId].SummWithDiscount,
                    thisId
                );
            }

            // если не Пушкинская карта - скрываем ФИО
            if (widget.buyType != "vodSochi" && widget.payType != "PushkinCard") {
            	$('.pay_right_col_form_label.fio').slideUp();
            } else {
            	$('.pay_right_col_form_label.fio').slideDown();
            }




            // если не банк карта - блокируем промокод
            if (thisId != 'Card' && thisId != 'SBP') {
                $('.pay_left_col_basket_button.promocodeButton').prop('disabled', true);
            } else {
                $('.pay_left_col_basket_button.promocodeButton').prop('disabled', false);
            }

        });



        // закрыть окно промокода
        $(document).on('click.widgetEvent', '.promocode_button_cancel', function(event) {
            $('.bar_bottom_total_container_bg').fadeOut('fast');
        });

        // клик на  открытии промокода
        $(document).on('click.widgetEvent', '.pay_left_col_basket_button', function(event) {
            $('.promocode_input').val('');
            $('.jsPromocodeOk, .jsPromocodeError').hide();
            $('.promocode_button_submit').prop('disabled', true);

            $('.bar_bottom_total_container_bg').fadeIn('fast');
        });

        // keypress на поле ввода промокода
        $(document).on('keyup.widgetEvent paste.widgetEvent', '.promocode_input', function(event) {

        	let $promocode = $('.promocode_input');

            // включаем /отключаем галку
            setTimeout( function(){
	            if (/\S/.test($promocode.val())) {
	            	// console.log('text promocode: ', );
	                $promocode.next().fadeIn('fast').next().fadeOut('fast');
	                $promocode.parent().siblings('.promocode_button_submit').prop('disabled', false);
	            } else {
	            	// console.log('empty promocode: ', );
	                $promocode.next().fadeOut('fast');
	                $promocode.parent().siblings('.promocode_button_submit').prop('disabled', true);
	            }
	        }, 100);
        });

        // keypress на поле ввода Email, Phone
        $(document).on('keyup.widgetEvent', '.jsFioInput, .jsEmailInput, .jsPhoneInput, .jsAdditionalFieldInput', function(event) {
            // console.log('pressed: ', "'" + $(this).val() + "'");

            // проверки
            var error = false;
            if ($(this).attr('name') == "email") {
                if (!validateEmail($(this).val())) {
                    error = true;
                    $(this).siblings('.jsError').find('.pay_right_col_form_error_text').text('Пожалуйста, укажите существующий адрес электронной почты');
                }

                // проверяем, что email не содержит icloud.com - на него не проходят письма
                let thisEmail = $(this).val();
                if (
                    // $(this).val().includes('@icloud.com') || 
                    // $(this).val().includes('@yahoo.com') ||
                    // $(this).val().includes('@gmail.com')
                    
                    (paymentsJson.result.MailDomainsBanned).some(word => thisEmail.includes(word))
                ) {
                	error = true;
                    $(this).siblings('.jsError').find('.pay_right_col_form_error_text').text('Пожалуйста, укажите другой адрес электронной почты. Этот сервис не принимает наши письма.');
                }

            }

            // '+7 (222) 222 22 22'
            if ($(this).attr('name') == "phone")
                if (!/^\+7\s\(\d{3}\)\s\d{3}\s\d{2}\s\d{2}$/.test($(this).val())) error = true;

            if ($(this).attr('name') == "fio")
                if (!/(\S+)\s+(\S+)/.test($(this).val())) error = true;

            if ($(this).attr('name') == "additional")
                if (!/(\S+)/.test($(this).val())) error = true;


            // включаем /отключаем ошибки
            if (error) {
                $(this).siblings('.jsOk').hide();
                $(this).addClass('error');
                $(this).siblings('.jsError').fadeIn('fast');
            } else {
                $(this).removeClass('error');
                $(this).siblings('.jsError').hide();
                $(this).siblings('.jsOk').fadeIn('fast');
            }
        });

        // форматируем поле с телефоном
        if ($('.jsPhoneInput').length) {
            $('.jsPhoneInput').mask('+7 (zxx) xxx xx xx', {
                translation: {
                    'x': { pattern: /[0-9]/ },
                    'z': { pattern: /[0-79]/ },
                }

            });
        }




        // подтвердить ввод  промокода
        $(document).on('click.widgetEvent', '.promocode_button_submit', async function(event) {

            event.preventDefault();
            $('.jsPromocodeOk').hide();

            $('.promocode_button_submit').text('Проверка промокода...').prop('disabled', true);

            if (widget.checkForError($('.promocode_input'))) {
                $('.jsPromocodeError .pay_right_col_form_error_text').text('Укажите правильный промокод');
                return;
            }

            // отправляем запрос на сервер
            var obj = {
                "method_type": "widget",
                "method": "AddPromocode",

                "params": {
                    "BuySessionId": widget.BuySessionId,
                    "Promocode": $('.promocode_input').val(),
                }
            };


            console.log("fetch request AddPromocode: ", obj);

            var response = await fetch(widget.apiUrl, {
                method: 'POST',
                body: JSON.stringify(obj)
            });

            var data = await response.json();
            console.log("fetch result AddPromocode:", data);
            if (data.error) {
                // console.log('Incorrect promocode');
                $('.promocode_button_submit').text('Применить').prop('disabled', false);
                $('.jsPromocodeOk').hide();
                $('.jsPromocodeError').fadeIn('fast');

                $('.jsPromocodeError .pay_right_col_form_error_text').html(data.error.message);
                return;
            }

            if( typeof(ym) != "undefined" ) ym(95054081, 'reachGoal', 'promokod');
            // если дошли сюда, то промокод подходит - перегружаем Step3

            // включаем preloader
            widget.showPreloader();
            $('.step3_payment').hide();
            $('.bar_bottom_total_container_bg').hide();

            // сброс таймера оплаты
            clearInterval(widget.downloadTimer);

            // загрузка методов оплаты

            try {

                var obj = {
                    "method_type": "widget",
                    "method": "GetPaymentsList",
                    "params": {
                        "BuySessionId": widget.BuySessionId,
                    },
                };

                console.log("fetch request GetPaymentsList: ", obj);

                var response = await fetch(widget.apiUrl, {
                    method: 'POST',
                    body: JSON.stringify(obj)
                });

                var data = await response.json();
                console.log("fetch result GetPaymentsList:", data);
                if (data.error) {
                    widget.gotoStep('step_errorloading', `${data.error.message} (Err-${data.error.code})`);
                    return;
                }

                window.paymentsJson = data;

                $('.promocode_button_submit').text('Применить').prop('disabled', false);


            } catch (error) {
                console.log('Catch error: ', error);
                widget.gotoStep('step_errorloading', `Ошибка доступа к серверу Err-000-7`);
                return;
            }

            if (typeof window.paymentsJson === 'undefined') {
                widget.gotoStep('step_errorloading', "Ошибка 9399. Попробуйте купить билеты позднее");
                return;
            }

            widget.initTimeCountdown();
            // console.log('debug window.paymentsJson: ', window.paymentsJson);
            widget.initStep3(window.paymentsJson);
            widget.gotoStep('step3_payment');

        });




        // слайдер спасибо от сбера

        // захват указателя на слайдере спасибо
        $(document).on('mousedown.widgetEvent', '.sber_block_slider_pointer', function(event) {
            console.log('start mousedown slider', );
            dragElement();

        });
        // document.getElementById("jsSberSliderPointer").addEventListener("ontouchmove", dragElement);

        // Touch!!! события на слайдер спасибо
        var jsSberSliderPointer = document.getElementById("jsSberSliderPointer");
        if (jsSberSliderPointer) {
            document.getElementById("jsSberSliderPointer").addEventListener("touchstart", touch2Mouse, true);
            document.getElementById("jsSberSliderPointer").addEventListener("touchmove", touch2Mouse, true);
            document.getElementById("jsSberSliderPointer").addEventListener("touchend", touch2Mouse, true);
        }



        // клик на шкале слайдера Сбер спасибо
        // defaultLevel пробрасываем для эмуляции нажатия на 0 уровень
        $(document).on('click.widgetEvent', '.sber_block_slider_wrap', function(e) {

            if (!widget.sliderWidth) widget.sliderWidth = $('.sber_block_slider_wrap').width();

            // узнаем координаты клика внутри картинки
            var parentOffset = $(this).parent().offset();
            var offsetX = e.pageX - parentOffset.left;
            var level = Math.round(offsetX / (widget.sliderWidth / (widget.sberSpasiboArr.length - 1)));
            // console.log('widget.sliderWidth: ', widget.sliderWidth);

            if (isNaN(level)) {
                level = 0;
                offsetX = 15;
            }
            // if (defaultLevel){
            //    level = defaultLevel;
            //    console.log('defaultLevel working ');
            // }

            // console.log('level before: ', level);
            if (level > (widget.sberSpasiboArr.length - 1)) level = widget.sberSpasiboArr.length - 1;

            var $sliderPointer = $('.sber_block_slider_pointer');
            // console.log('level after: ', level);
            var offsetLeft = $sliderPointer.offsetLeft;

            // переставляем слайдер
            // $('.sber_block_bonus_text').text(widget.sberSpasiboArr[level].SummSaving);
            $('.sber_block_header_sum_num').text(widget.sberSpasiboArr[level].SummSaving);

            $sliderPointer.css({
                'left': (offsetX - 15) + "px",
                'background-position': (-offsetX * 1.1) + 'px center'
            });
            // var $sliderPointer = $('.sber_block_slider_pointer');
            widget.discountCode = widget.sberSpasiboArr[level].DiscountCode;

            widget.addDiscount("Бонусы от СберСпасибо",
                widget.sberSpasiboArr[level].SummSaving,
                widget.sberSpasiboArr[level].SummWithDiscount,
                'SberSpasibo'
            );



        });

        // Закрыть виджет спасибо
        $(document).on('click.widgetEvent', '.pay_right_col_sber_close', function(e) {
            $('.pay_right_col_sber_wrap').fadeOut();
            $('.sber_block').slideUp();
            $('.pay_right_cards_wrap').slideDown();
            $('#SberSpasibo').removeClass('active');
            $('#Card').trigger('click');

        });

        // открыть виджет спасибо
        $(document).on('click.widgetEvent', '#SberSpasibo', function(e) {

            $('.sber_block_header_text span').text(getWordBonusOnly(widget.sberSpasiboBalance));

            $('.pay_right_cards_wrap').slideUp();
            $('.pay_right_col_sber_wrap').fadeIn();
            $('.sber_block').slideDown();
            $('.sber_block_slider_wrap').trigger('click', [0]);

        });


        // выделение сиденья на схеме зала - событие selectSeat
        $(document).on('selectSeat.widgetEvent', function(event, actionType, placeInfo, placePrice, PlaceID, DiscountCode, placeType, X) {

			document.dispatchEvent(new CustomEvent("gtm_select_seat", {detail: {event, actionType, placeInfo, placePrice, PlaceID, DiscountCode, placeType}}));

            console.log('selectedSeats: ', widget.selectedSeats);

            // Если VOD "только для себя"
            if (
            	((widget.vod.purchaseType) && (widget.vod.purchaseType == 1)) ||
            	(widget.buyType == "vodSochi" )
            ) return;


            // ограничение на число мест
            if ((widget.selectedSeats == window.hallplanJson.result.HallInfo.NumberAvailablePlaces) ||
                (widget.selectedSeats == 5)
            ) {
                // Если закончились места из-за covid19 - меняем текст
                if (window.hallplanJson.result.HallInfo.NumberAvailablePlaces < 5) {
                    $(".step_limit5tickets_maintext").html(`В связи с ограничениями на число зрителей в зале<br> на данном сеансе осталось ${window.hallplanJson.result.HallInfo.NumberAvailablePlaces} свободных места`);
                }

                // Если НЕ VOD "свободный выкуп" - то показываем ограничение. Для своб выкупа ограничений нет
                if (!((widget.vod.purchaseType) && (widget.vod.purchaseType == 2))) {
                    $(".step_limit5tickets").fadeIn(300);
                    return;
                }


            }
            // console.log('actionType, placeInfo, placePrice, PlaceID, DiscountCode: ', actionType, placeInfo, placePrice, PlaceID, DiscountCode);

            var match = placeInfo.match(/Ряд (\d+) Место (\d+)/);
            var thisRow = match[1],
                thisPlace = match[2];

            var match = placePrice.match(/(\d+)/);
            var placePrice = match[1];

            PlaceID = parseInt(PlaceID);

            // Если выбор места
            if (actionType == "select") {
                widget.ticketsBasket.push({
                    DiscountCode: DiscountCode,
                    PlaceID: parseInt(PlaceID),
                    Price: parseInt(placePrice),
                    Row: parseInt(thisRow),
                    Place: parseInt(thisPlace),
                    PlaceType: parseInt(placeType),
                    X: parseFloat(X),
                });

                // Если в категории > 1 типа места вызываем всплывашку с выбором категории
                // или есть 1, но НЕ взрослая 

                if (window.hallplanJson.result.Prices.TypeID[placeType].length > 1 || 
                    (
                    window.hallplanJson.result.Prices.TypeID[placeType].length == 1 &&
                    window.hallplanJson.result.Prices.TypeID[placeType][0].Name != "Взрослый"
                    )    

                 ) {
                    // console.log('placeType: ', placeType); 
                    // console.log('window.hallplanJson.result.Prices.TypeID[placeType]: ', window.hallplanJson.result.Prices.TypeID[placeType]); 
                    

                    // console.log('show category menu', ); 

                    var $seatsCategoriesBlock = $('.step1_choose_cat_seats_block');
                    if (widget.priceTypeTemplate == "") widget.priceTypeTemplate = $('div[jsPriceTypeTemplate]').clone();
                    $seatsCategoriesBlock.empty();


                    var isAdultTicket = false;
                    var isDogTicket = false;

                    // проверяем, есть ли уже собачий билет в корзине  (хвостик)
                    (widget.ticketsBasket).forEach(function(thisTicket) {
                    	if (thisTicket.DiscountCode == 8031) isDogTicket = true;
                    });


                    // проверяем есть ли взрослое место, или студенческое РЯДОМ
                    (widget.ticketsBasket).forEach(function(thisTicket, thisIndex) {
                    	// console.log('thisTicket: ', thisTicket);
                    	if (
                    		(thisTicket.DiscountCode == 0 || thisTicket.DiscountCode == 7080 || thisTicket.DiscountCode == 7081 || thisTicket.DiscountCode === undefined) &&
                    		(thisIndex < widget.ticketsBasket.length - 1) &&
                    		(thisRow == thisTicket.Row)  &&
                    		(thisPlace == (thisTicket.Place + 1)   ||  thisPlace == (thisTicket.Place - 1) )
                    		){
                    		isAdultTicket = true;
                    	}
                    });



                    console.log('isAdultTicket in basket: ', isAdultTicket);

                    var isAdultCatForThisPlace = false;

                    (window.hallplanJson.result.Prices.TypeID[placeType]).forEach(function(thisPriceType, thisIndex) {


                        // console.log('thisPriceType: ', thisPriceType);
                        // console.log('widget.priceTypeTemplate: ', widget.priceTypeTemplate);
                        var $thisCatTemplate = widget.priceTypeTemplate.clone();
                        $thisCatTemplate.attr('placeID', parseInt(PlaceID));
                        $thisCatTemplate.attr('DiscountCode', thisPriceType.DiscountCode);
                        $thisCatTemplate.attr('Price', thisPriceType.Price);
                        $thisCatTemplate.attr('Name', thisPriceType.Name);
                        // $thisCatTemplate.attr('PriceTypeIndex', thisIndex);
                        $thisCatTemplate.attr('FlagCombinationTicket', thisPriceType.FlagCombinationTicket);
                        $thisCatTemplate.attr('FlagSkipOnlineBar', thisPriceType.CombinationTicketInfo?.FlagSkipOnlineBar);


                        $thisCatTemplate.find('.step1_choose_cat_seat_name').html(thisPriceType.Name);
                        $thisCatTemplate.find('.step1_choose_cat_seat_price').html(thisPriceType.Price + "&nbsp;₽");
                        $thisCatTemplate.find('.step1_choose_cat_seat_descr').attr('title', thisPriceType.Description);
                        $thisCatTemplate.find('.step1_choose_cat_seat_descr_text').html(thisPriceType.DescriptionShort);

                        if (thisPriceType.Name == "Взрослый") isAdultCatForThisPlace = true;


                        // блок со скидкой
                        // console.log('parseInt(thisPriceType.DiscountPercent): ', parseInt(thisPriceType.DiscountPercent));
                        if (parseInt(thisPriceType.DiscountPercent) > 0)
                            $thisCatTemplate.find('.step1_choose_cat_seat_discount').html("-" + thisPriceType.DiscountPercent + "%");
                        else
                            $thisCatTemplate.find('.step1_choose_cat_seat_discount').hide();

                        if (thisPriceType.Default) $thisCatTemplate.addClass('active');

	                	// если взрослых мест не выбрано, или если уже есть собачье место (хвостик)  то категорию собак блокируем
                    	if ((!isAdultTicket && thisPriceType.DiscountCode == "8031" )
                    		|| (isDogTicket && thisPriceType.DiscountCode == "8031" )
                    		)
                    	{
    						$thisCatTemplate.css({
    							'opacity': '0.3',
    							'cursor' : 'not-allowed'
    						});
    						$thisCatTemplate.attr('jsNotAllowed', true);
                    	};

                    	// для собачьего места (хвостик) рисуем лапку вместо кода скидки
                    	if (thisPriceType.DiscountCode == "8031"){
                    		$thisCatTemplate.find('.step1_choose_cat_seat_discount').empty();
                    		$thisCatTemplate.find('.step1_choose_cat_seat_discount')
                    			.css({
                    				'background-color':'initial',
                    				'bottom':'1px',
                    				'right':'3px',
                    					})
                    			.html(`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M10.4697 9.60352C12.462 9.03938 13.587 10.5313 15.7764 11.6494L16.2285 11.8672C19.8902 13.5226 20.1108 15.8764 18.5557 16.8623C17.0005 17.8477 14.9058 16.4513 13.0605 17.0635C13.0547 17.0653 13.0488 17.0675 13.043 17.0693C13.0371 17.0712 13.0313 17.0724 13.0254 17.0742C11.1564 17.6171 10.3369 19.9194 8.46875 19.998C6.60071 20.0764 5.31357 18.0554 7.23535 14.6641C8.5452 12.3525 8.38117 10.3121 10.4697 9.60352ZM0.320312 9.54785C1.11654 8.50523 3.14374 8.60574 4.84863 9.77148C6.5541 10.9372 7.2917 12.7277 6.49609 13.7705C5.70009 14.8133 3.6727 14.7134 1.96777 13.5479C0.26227 12.3821 -0.475307 10.5906 0.320312 9.54785ZM15.0557 6.55469C15.7006 4.65532 17.2689 3.43554 18.5576 3.83105C19.8471 4.2273 20.3689 6.08908 19.7236 7.98926C19.0786 9.88858 17.5104 11.1076 16.2217 10.7119C14.9327 10.3155 14.4104 8.45486 15.0557 6.55469ZM3.85254 2.31836C5.12593 1.67254 7.00973 2.64564 8.05957 4.49219C9.1088 6.33866 8.92734 8.35916 7.6543 9.00488C6.38089 9.65073 4.49711 8.67668 3.44727 6.83008C2.39763 4.98357 2.57906 2.96374 3.85254 2.31836ZM11.1953 0.0166016C12.6221 -0.177961 14.026 1.35086 14.3301 3.43066C14.6341 5.51017 13.724 7.35322 12.2969 7.54785C10.8702 7.7424 9.46633 6.21438 9.16211 4.13477C8.85801 2.05498 9.76791 0.210901 11.1953 0.0166016Z" fill="white"/>
									</svg>`);
                			if (window.mobileVersion){
                				$thisCatTemplate.find('.step1_choose_cat_seat_discount').css({'position':'absolute'});
                			}

                    	}

                    	// если кинобранч
                    	if (thisPriceType.CombinationTicketInfo !== undefined){
                    		$thisCatTemplate.addClass('kinobranch');
                    		$thisCatTemplate.css('background-color', '#' + thisPriceType.CombinationTicketInfo.Color);

                    		// $thisCatTemplate.find('.step1_choose_cat_seat_discount').hide();
                    		$thisCatTemplate.find('.step1_choose_cat_seat_img').attr('src', thisPriceType.CombinationTicketInfo.Icon).css('display', 'block');

                    		$thisCatTemplate.find('.step1_choose_cat_seat_popup_head').html(thisPriceType.CombinationTicketInfo.PopupTitle);
                    		$thisCatTemplate.find('.step1_choose_cat_seat_popup_text').html(thisPriceType.CombinationTicketInfo.PopupText);
                    		$thisCatTemplate.find('.step1_choose_cat_seat_popup_link').attr('href', thisPriceType.CombinationTicketInfo.PopupLink).css('color', `#${thisPriceType.CombinationTicketInfo.PopupColorForLink}`);
                    		$thisCatTemplate.find('.step1_choose_cat_seat_popup_link_img').css('fill', `#${thisPriceType.CombinationTicketInfo.PopupColorForLink}`);
                    		$thisCatTemplate.find('.step1_choose_cat_seat_popup_link span').text(thisPriceType.CombinationTicketInfo.PopupTextForLink);
                    	}



                        $thisCatTemplate.appendTo($seatsCategoriesBlock);

                    });

                    $('.step1_choose_cat_block').slideDown();

                    // проверяем, есть ли в категории взрослый билет. Если нет - включаем первую категорию  
                    console.log('isAdultCatForThisPlace: ', isAdultCatForThisPlace); 
                    if (!isAdultCatForThisPlace) { 
                        // кликаем 
                        $('.step1_choose_cat_seats_block .step1_choose_cat_seat_wrap').first().addClass('active').trigger('click');

                    }

                        
                }



            }
            // Если снятие выбора
            else {

                var thisIndex = (widget.ticketsBasket).findIndex(ticket => ticket.PlaceID == PlaceID);
                // удаляем
                (widget.ticketsBasket).splice(thisIndex, 1);

                $('.selected_seats_popup').hide();

                // Проверка собачьих мест (хвостик)
                {
                	var isDogTicket = false;
                	var dogTicket;
                	var isNearAdultTicket = false;

                	// проверяем, есть ли собачий билет (хвостик)
                	(widget.ticketsBasket).forEach(function(thisTicket) {
                		if (thisTicket.DiscountCode == 8031){
                			isDogTicket = true;
                			dogTicket = thisTicket;
                		}
                	});
                	console.log('собачий билет (хвостик): ', dogTicket );

                	// проходим по билетам и смотрим, остался ли рядом взрослый
                	if (isDogTicket)
                	(widget.ticketsBasket).forEach(function(thisTicket) {
                		// console.log('thisTicket: ', thisTicket);

                		if (thisTicket.DiscountCode == 8031) return;

                		if (
	                			dogTicket.Row == thisTicket.Row  &&
	                			(dogTicket.Place == (thisTicket.Place + 1)   ||  dogTicket.Place == (thisTicket.Place - 1) ) &&
	                			(thisTicket.DiscountCode == 0 || thisTicket.DiscountCode == 7080 || thisTicket.DiscountCode == 7081 || thisTicket.DiscountCode === undefined)
                			){
                			isNearAdultTicket = true;
	                		// console.log('этот билет рядом с собакой ', );
                		}
                	});

                	// console.log('isDogTicket: ', isDogTicket);
                	// console.log('isNearAdultTicket: ', isNearAdultTicket);

                	// если не нашли места рядом - кликаем на место с собакой
                	if (isDogTicket && !isNearAdultTicket){
                		var dogPlace = document.querySelector(`#svgCanvas g[data-placeID="${dogTicket.PlaceID}"]`);
                		console.log('dogPlace: ', dogPlace);

                		// жмем на место с собакой
                		setTimeout(function(){
                		    let event = new Event("click");
                		    dogPlace.dispatchEvent(event);
                		}, 0);


                	}




                	// проверяем, если ни одного взрослого или студенческого места не осталось - снимаем собачье место (хвостик)

                }



            }

            // console.log('widget.ticketsBasket: ', widget.ticketsBasket);

            // Пересчет кол-ва мест внизу
            widget.recalcSelectedSeatsPopup();

			if( typeof(ym) != "undefined" && actionType == "select" && !widget.bStartChoosingPlaces ) {
				ym(95054081,'reachGoal','chose_place');
				widget.bStartChoosingPlaces = true;
			}
        });


        // Step3 клик на оплатить, на окне подтверждения данных 
        // $(document).on('click.widgetEvent', '.jsGotoStep4', function(event) {
        $(document).on('click.widgetEvent', '.jsPaymentsSubmit', function(event) {
            event.preventDefault();


            widget.gotoStep('step_preloader');
            widget.loadPayOrder()



        });

        // клик на info кинобранч -- показываем всплывашку
        $(document).on('click.widgetEvent', '.step1_choose_cat_seat_info', function(event) {
        	console.log('click: ', );
        	event.stopPropagation();
        	var $this  = $(this);
        	$this.parent().parent().siblings('.step1_choose_cat_seat_popup').slideDown();
        	// $this.siblings('.step1_choose_cat_seat_popup').fadeIn();
        });

        // закрыть всплывашку на i на местах
        $(document).on('click.widgetEvent', '.step1_choose_cat_seat_popup_close', function(event) {
        	event.stopPropagation();
        	$(this).parent().slideUp();
        });

        // клик на всплывашку - ничего не делаем
        $(document).on('click.widgetEvent', '.step1_choose_cat_seat_popup', function(event) {
        	event.stopPropagation();
        });


        // слик на заблокированную кнопку - показываем описание почему заблокирована 
        $(document).on('mouseenter.widgetEvent mouseleave.widgetEvent click.widgetEvent', '.fake_layer_pay_card', function(event) {
            console.log('button clicked'); 
            

            let $button = $(this).find('button');
        	
            let $this = $(this);
            if ($button.prop('disabled')) {
                $('.legend_tooltip_box').removeClass('active');
                if (event.type === 'mouseleave'){
                    return;                            
                }

                console.log('button disabled'); 
                 $this.find('.legend_tooltip_box').addClass('active');
                event.stopPropagation();
            }
        });


        // закрыть/выбор категории мест
        $(document).on('click.widgetEvent', '.step1_choose_cat_close, .step1_choose_cat_seat_wrap', function(event) {

        	// если она disabled - ничего не делаем
        	if ($(this).attr('jsNotAllowed') == 'true'){
        		return;
        	};

            // console.log('$(this).attr(discountcode): ', $(this).attr('discountcode'));

            // если НЕ нажали на закрытие - значит нажали на категорию
            if (!$(this).hasClass('step1_choose_cat_close')) {
                // проставляем категорию, взятую из всплывашки
                var thisTicket = widget.ticketsBasket.find(obj => obj.PlaceID == $(this).attr('placeID'));
                thisTicket.DiscountCode = $(this).attr('DiscountCode');
                thisTicket.Price = $(this).attr('Price');
                thisTicket.Name = $(this).attr('Name');
                thisTicket.FlagCombinationTicket =  JSON.parse($(this).attr('FlagCombinationTicket'));
                thisTicket.FlagSkipOnlineBar =  $(this).attr('FlagSkipOnlineBar');


                widget.recalcSelectedSeatsPopup();
            }
            // console.log('thisTicket: ', thisTicket);
            // проверяем, что клик реальный. Только тогда закрываем всплывашку. 
            // НЕ реальный - если через trigger при показе всплывашки
            if (event.originalEvent !== undefined) {
                $('.step1_choose_cat_block').slideUp();
                console.log('реальный клик ',);
            } 
            
        });

        // стрелка на подробнее в VOD кинотеатрах
        $(document).on('click.widgetEvent', '.vod_cinema_details_arrow, .vod_cinema_details_arrow_mob', function() {
            // console.log('clicked .vod_cinema_details_arrow ', );

            let $thisMapDiv = $(this).closest('.vod_cinema_details_wrap').find('.vod_cinema_details_map');


            // Если надо открыть и еще нет карты  - включаем карту
            if ((!$(this).hasClass("active")) && (!$thisMapDiv.has("ymaps").length)) {


                let thisCinemaIndex = $thisMapDiv.data("mapsid");
                let thisCinemaObj = {
                    latitude: $thisMapDiv.data("latitude"),
                    longitude: $thisMapDiv.data("longitude"),
                };

                $thisMapDiv.html(`

                  <script>
                  function initVodMap${thisCinemaIndex}(){
                    var myMap = new ymaps${thisCinemaIndex}.Map('maps_id${thisCinemaIndex}', {
                      center: [${thisCinemaObj.latitude}, ${thisCinemaObj.longitude}],
                      zoom: 14,
                      controls: []
                    });
                    var myPlacemark = new ymaps${thisCinemaIndex}.Placemark([${thisCinemaObj.latitude}, ${thisCinemaObj.longitude}],{}, {
                        iconLayout: "default#image",
                        iconImageHref: '/application/data/icons/marker.svg',
                        iconImageSize: [20, 42],
                        iconImageOffset: [-15, -42]
                    });
                    myMap.geoObjects.add(myPlacemark);
                  };

                  </script>
                  <script src="https://api-maps.yandex.ru/2.1/?lang=ru_RU&ns=ymaps${thisCinemaIndex}&onload=initVodMap${thisCinemaIndex}&apikey=c7f4ec60-2c1f-49b7-b751-f3bd8e7194da"  type="text/javascript"></script>



            `);

            }
            $(this).toggleClass("active");
            let $this = $(this).closest(".vod_cinema_details_wrap").find(".hideinactive");
            $this.toggle('fast');

            // для моб версии гасим текст описания
            if (window.mobileVersion) {
                $(this).closest(".vod_cinema_details_wrap").find(".vod_cinema_details_text").toggle('fast');
            }



        });

        // поиск в VOD кинотеатрах
        $(document).on('keyup.widgetEvent', '.vod_cinema_search_input', function() {

            let str = $(this).val();

            // Ищем все выведенные кинотеатры
            $(".vod_cinema_group .vod_cinema_details_wrap:not([jsVodCinemaTemplate])").each(function() {
                // $(".vod_cinema_group .vod_cinema_details_wrap").each(function(){
                let $this_cinema = $(this);
                console.log('$this_cinema.data("cinemaname"): ', $this_cinema.data("cinemaname"));

                // если название не содержит строку - гасим
                let regexp = new RegExp(str, "i");

                if (!regexp.test($this_cinema.data("cinemaname"))) {
                    $this_cinema.fadeOut('fast');
                } else {
                    $this_cinema.fadeIn('fast');
                }
            })
        });


        // click на radio на имени VOD кинотеатра
        $(document).on('click.widgetEvent', '.combo_radio_fake.vod', function(event) {
            // console.log('$(this): ', $(this));
            // console.log('name: ', $(this).closest(".vod_cinema_details_wrap").data('cinemaname'));

            widget.vod.cinemaName = $(this).closest(".vod_cinema_details_wrap").data('cinemaname');
            widget.vod.cinemaId = $(this).closest(".vod_cinema_details_wrap").data('cinemaid');
            $(".vod_content_col_right_selector_text.cinema").text(widget.vod.cinemaName);
            widget.toggleVodCinemasSelector();

            // в календарь загружаем статические  данные для этого кинотетатра

            let allowDates = [];
            window.vodJson.result.cinemas[widget.vod.cinemaId].dates.forEach(function(thisDate) {
                allowDates.push(thisDate.date);
            })

            widget.calendar.set("enable", allowDates);

            // выключаем кнопку далее (если выключена), т.к. надо выбрать сеанс
            $('.jsVodGotoStep2').prop("disabled", true);

            // очищаем сеансы, если были
            $('.vod_seans:not([jsvodseanstemplate])').remove();

            // снимаем disabled с селектора календаря
            $('.vod_content_col_right_selector_header_wrap.calendar_selector').removeClass('disabled');

        });


        // открыть/скрыть селектор VOD кинотеатров
        $(document).on('click.widgetEvent', '.vod_content_col_right_selector_header_wrap.cinema_selector', function(event) {
            // console.log('click .vod_content_col_right_selector_header_wrap.cinema_selector: ', );
            widget.toggleVodCinemasSelector();
        });



        // открыть/скрыть селектор VOD календаря
        $(document).on('click.widgetEvent', '.vod_content_col_right_selector_header_wrap.calendar_selector', function(event) {
            // console.log('click .vod_content_col_right_selector_header_wrap.calendar_selector: ', );
            if (!$(this).hasClass('disabled'))
                widget.toggleVodCalendarSelector();
        });


        // открыть/скрыть селектор VOD сеансов
        $(document).on('click.widgetEvent', '.vod_content_col_right_selector_header_wrap.seans_selector', function(event) {
            // console.log('click .vod_content_col_right_selector_header_wrap.seans_selector: ', );
            // $(".vod_cinema_search, .vod_cinema_group").toggle();
            if (!$(this).hasClass('disabled'))
                widget.toggleVodSeansSelector();
        });


        // клик на raio в выборе типа покупки зала
        $(document).on('click.widgetEvent', '.combo_radio_fake.vod_combo_purchase', function(event) {
            event.stopPropagation();
            // console.log('$(this): ', $(this).val());
            $('.vod_purchase_type').removeClass('selected');
            $(this).closest('.vod_purchase_type').addClass('selected');
            widget.vod.purchaseType = $(this).val();

            // включаем кнопку далее
            $('.jsVodGotoStep3').prop("disabled", false);
        });


        // клик на всем блоке в выборе типа покупки зала
        $(document).on('click.widgetEvent', '.vod_purchase_type', function(event) {
            // console.log('.vod_purchase_type: ', );
            $(this).find("input.combo_radio_fake").trigger("click");
        });





        // скрыть показать карту кинотеаров VOD
        $(document).on('click.widgetEvent', '.jsToggleVodMap', function(event) {
            console.log('click jsToggleVodMap', );
            let $vod_map_bg = $(".vod_map_bg");

            console.log('vod_map_bg.hasClass(hidden): ', $vod_map_bg.hasClass('hidden'));

            // если надо скрыть
            let right = "-=150px";
            let opacity = 0;
            let action = "hide";

            // если надо показать
            if ($vod_map_bg.hasClass('hidden')) {
                right = "+=150px";
                opacity = 1;
                action = "show";
                $vod_map_bg.show();
            }

            $vod_map_bg.toggleClass('hidden');


            $('.vod_map_main').animate({
                right: right,
                opacity: opacity
            }, 500);

            $vod_map_bg.animate({
                opacity: opacity
            }, 500, function() {
                if (action == "hide") $vod_map_bg.hide();
            });



        });

        // Далее в Yandex картах
        $(document).on('click.widgetEvent', '.jsVodMapsYandexNextButton', function(event) {

            // гасим карту
            $(".vod_map_head_left .jsToggleVodMap").trigger("click");


            // Эмулируем нажатие на нужном селекторе
            // widget.vod.mapCinemaId - заполняется при нажатии на карту Yandex
            $(`.vod_cinema_details_wrap[data-cinemaid="${widget.vod.mapCinemaId}"]`).find('input.combo_radio_fake.vod').trigger('click');


        });

        // выбор времени сеанса
        $(document).on('click.widgetEvent', '.vod_seans', function(event) {
            // console.log('click vod_seans', );
            $('.vod_seans').removeClass('selected');
            $(this).addClass('selected');
            widget.vod.sessionId = $(this).data("sessionid");
            // включаем далее
            $('.jsVodGotoStep2').prop("disabled", false);
            if (widget.buyType == "vodSochi") {
            	$('.jsVodGotoStep3').show();
            	$('.jsVodGotoStep2').hide();
            }
        });

        // Клик на далее после выбора времени сеанса
        $(document).on('click.widgetEvent', '.jsVodGotoStep2', async function(event) {
            await widget.initStepVod2();

            history.pushState({ page: "step_vod2" }, "");
            widget.gotoStep('step_vod2');
        });

        // Клик на далее после выбора типа VOD покупки
        $(document).on('click.widgetEvent', '.jsVodGotoStep3', function(event) {

            // ставим сессию сеанса - выбранный сеанс VOD
            widget.ucsSessionId = widget.vod.sessionId;

            widget.showPreloader();

            // тут показываем зал

            widget.loadHallPlan();
            widget.recalcSelectedSeatsPopup();

        });

        // клик на вопросе тип покупки моб версия
        $(document).on('click.widgetEvent', '.jsShowVodPurchaseTypeHelp', function(event) {
            // console.log('.jsShowVodPurchaseTypeHelp: ',);
            event.stopPropagation();
            if (!window.mobileVersion) return;

            var classes = $(this).closest('.vod_purchase_type').attr("class").split(/\s+/);
            var $thisDiv = $('.vod_help_wrap');

            if (classes.includes("type1")) {
                $thisDiv.find('.vod_help_main').text(`Только для себя`);
                $thisDiv.find('.vod_help_descr').text(`Весь зал будет ваш на время сеанса, можете позвать друзей или смотреть фильм в одиночку`);
            }
            if (classes.includes("type2")) {
                $thisDiv.find('.vod_help_main').text(`Свободный выкуп`);
                $thisDiv.find('.vod_help_descr').text(`При свободном выкупе необходимо купить минимум N мест. Сеанс точно состоится`);
            }
            if (classes.includes("type3")) {
                $thisDiv.find('.vod_help_main').text(`Колесо фортуны`);
                $thisDiv.find('.vod_help_descr').text(`Возможно выкупить любое количество билетов, но сеанс состоится, если за сутки будет продано <span style="white-space: nowrap;">${vodTypesFromSessionJson.result.min_hall_reserve_places}</span> или более мест`);

            }


            $('.step1_choose_cat_bg.vod_purchase_help').fadeIn();
            $('.step1_choose_cat_block.vod_purchase_help').slideDown();
        });

        // закрыть подсказку типа покупки моб версии
        $(document).on('click.widgetEvent', '.step_vod_help_close', function(event) {
            // console.log('.jsShowVodPurchaseTypeHelp: ',);
            if (!window.mobileVersion) return;

            $('.step1_choose_cat_block.vod_purchase_help').slideUp();
            $('.step1_choose_cat_bg.vod_purchase_help').fadeOut();
        });

        // События Vipplay1

        // показать info для постера подписки
        $(document).on('click.widgetEvent', '.vipplay_poster_info', function(event) {
            $(this).siblings('.vipplay_poster_info_wrap').slideToggle();
        });

        // скрыть info для постера подписки
        $(document).on('click.widgetEvent', '.vipplay_poster_info_close', function(event) {
            $(this).parent().slideToggle();
        });


        // клик на подписку  -выбор подписки
        $(document).on('click.widgetEvent', '.vipplay_subscr_item', function(event) {
            $(this).find('.btn_vipplay_subscr').trigger('click');
        });

        // клик на подписку  -выбор подписки

        $(document).on('click.widgetEvent', '.btn_vipplay_subscr', function(event) {
            event.stopPropagation();
            // console.log('btn_vipplay_subscr: ', );
            $('.vipplay_subscr_item').removeClass('active').addClass('inactive').find('.btn_vipplay_subscr').text("Выбрать");
            $(this).text('Выбрано');
            $(this).parent().removeClass('inactive').addClass('active');

            widget.vipPlaySubscr.type = $(this).data('subscr_id');
            $('.jsVipplayGotoBasket').prop('disabled', false);
            // console.log('widget.vipPlaySubscr.type: ', widget.vipPlaySubscr.type);

        });

        // "Продолжить" в подписке, переход к step3
        $(document).on('click.widgetEvent', '.jsVipplayGotoBasket', widget.vipplayGotoBasket);


        // события Vipplay promo

        $(document).on('click.widgetEvent', '.vipplay_promo_right_col_button', async function(event) {
            window.open('/kinoteka/', '_blank');
        });

        // переход на payend
        $(document).on('click.widgetEvent', '.jsGotoPayEnd', async function(event) {
            history.pushState({ page: "step4_payment" }, "");

            $('.step_vipplay_promo').fadeOut('', function() {
                $('.step4_payment').fadeIn('');
            });
        });

        // нажатие на селектор выбора еды
        $(document).on('click.widgetEvent', '.push_method_header', async function(event) {
        	$(this).siblings('.push_method_details').slideToggle();
        	$(this).find('.push_select_arr').toggleClass('active');
        });

        // нажатие на селектор выбора времени
        $(document).on('click.widgetEvent', '.push_time_select', async function(event) {
        	$('.push_time_select').removeClass('active');
        	$(this).addClass('active');
        });

        // нажатие на селектор выбора зала
        $(document).on('click.widgetEvent', '.push_hall_select', async function(event) {
        	$('.push_hall_select').removeClass('active');
        	$(this).addClass('active');
        });

        // клик на назад в заказе еды в зал
        $(document).on('click.widgetEvent', '.jsGotoStepBack', function(event) {
        	$(this).hide();
        	$('.push_method_wrap.select_method').show();
        	$('.push_method_wrap.select_time').show();

        	$('.push_method_wrap.select_hall').hide();
        	$('.push_method_wrap.select_row').hide();
        	$('.push_method_wrap.select_place').hide();
        });

        // клик на вперед в заказе еды в зал
        $(document).on('click.widgetEvent', '.jsGotoStepPay', function(event) {

        	// если доставка еды в зал, но НЕ заполнили ряд или место
        	if (
        		($('.combo_radio_fake.delivery_type:checked').val() == "Доставка в зал") &&
        		(	$('.jsRowNum').val() =="" || $('.jsPlaceNum').val() =="" )
    		){
        		return;
        	}

        	// если заберу сам
        	// if ($(.combo_radio_fake).val() != "Доставка в зал")

        	// скрываем кнопки
        	$(this).hide();
        	$('.jsGotoStepBack').hide();

        	// скрываем панель заказа еды
        	$('.pay_right_col_form.order_food').hide();
        	$('#payment-form').show();


        	$('.jsGotoStep4').show();


        });


        // закрыть popup бара
        $(document).on('click.widgetEvent', '.widget_bar_popup_close, .widget_bar_popup_button, .widget_bar_popup_close_mob', function(event) {

        	event.stopPropagation();
        	if ($(window).width() < 780){
        		console.log('small window close ', );
        		$('.widget_bar_popup_wrap').css('bottom', '-450px');
        	} else {
        		$('.widget_bar_popup_wrap').hide();
        	}

        });


        // закрыть всплывашку подтверждения данных 
        $(document).on('click.widgetEvent', '.payments_submit_close, .payments_submit_wrap', function(event) {
        	
        	if ($(window).width() < 780){
        		$('.payments_submit_wrap').animate({
        		    marginBottom: '-380'
        		}, 500);
        		
        	} 
			$('.payments_submit_error_outer').hide();
        	$('.payments_submit_wrap').fadeOut();
        	


        });
        
        
        let submitTime = 3;
        let timerId;
        function changeSubmitTime(){
        	
        	
        	if (submitTime == 0) {
        		$('.payments_submit_wrap .jsPaymentsSubmit span').text("");
        		$('.payments_submit_wrap .jsPaymentsSubmit').attr("disabled", false);
        		return;
        	}
        	
        	timerId = setTimeout(function(){
        		$('.payments_submit_wrap .jsPaymentsSubmit span').text("( " + submitTime + " )");
        		
        		changeSubmitTime();
        	}, 1000);
        	
        	submitTime--;
        	
        	
        }

        // открыть всплывашку подтверждения данных. До не надо проверить
        $(document).on('click.widgetEvent', '.jsGotoStep4', function(event) {
        	
        	event.preventDefault();
        	
        	// Проверки для Валентина
        	if (widget.valentine == "Valentine2022") {
        	    var checkFields = ['.jsNameInputFrom', '.jsEmailInputFrom', '.jsNameInputTo', '.jsEmailInputTo', ];
        	    var errorFlag = false;
        	    checkFields.forEach(function(thisName) {

        	        var $thisField = $(thisName);
        	        if ($thisField.val() == "") {
        	            $thisField.addClass('error');
        	            $thisField.siblings('.jsOk').hide();
        	            $thisField.siblings('.jsError').show();
        	            errorFlag = true;
        	            return;
        	        } else {

        	            // проверяем Email поля отдельно
        	            if (thisName.includes('Email') && (!validateEmail($thisField.val()))) {
        	                $thisField.addClass('error');
        	                $thisField.siblings('.jsOk').hide();
        	                $thisField.siblings('.jsError').show();
        	                errorFlag = true;
        	                return;
        	            }

        	            // Всё хорошо
        	            $thisField.removeClass('error');
        	            $thisField.siblings('.jsOk').show();
        	            $thisField.siblings('.jsError').hide();
        	        }
        	    });

        	    if (errorFlag) return;


        	} 
            else {
        	    // проверяем заполненность полей обычной покупки
                if (widget.isErrorInPersonalData()) return;
                
                let thisEmail = $('.pay_right_col_form_input.jsEmailInput').val();

        	    // если содержит icloud.com
                if (
                    (paymentsJson.result.MailDomainsBanned).some(word => thisEmail.includes(word))
                    // $('.pay_right_col_form_input.jsEmailInput').val().includes('@icloud.com') || 
        	    	// $('.pay_right_col_form_input.jsEmailInput').val().includes('@yahoo.com') ||
                    // $('.pay_right_col_form_input.jsEmailInput').val().includes('@gmail.com')
                    
        	    	) {
                    $('.pay_right_col_form_input.jsEmailInput').siblings('.jsError').show().find('.pay_right_col_form_error_text').text('Пожалуйста, укажите другой адрес электронной почты. Этот сервис не принимает наши письма.');
        	    	return;
                }
                
                // если есть дополнительно поле 
                if (window.paymentsJson.result.isAdditionalFieldEnabled) {
                    var checkFields = ['.jsAdditionalFieldInput'];
                    var errorFlag = false;
                    checkFields.forEach(function(thisName) {

                        var $thisField = $(thisName);
                        if ($thisField.val() == "") {
                            $thisField.addClass('error');
                            $thisField.siblings('.jsOk').hide();
                            $thisField.siblings('.jsError').show();
                            errorFlag = true;
                            return;
                        } else {

                            // Всё хорошо
                            $thisField.removeClass('error');
                            $thisField.siblings('.jsOk').show();
                            $thisField.siblings('.jsError').hide();
                        }
                    });

                    if (errorFlag) return;


                }




        	}


        	// блокируем кнопку
        	// $(this).prop('disabled', true);
        	clearInterval(widget.downloadTimer);

        	// сохраняем данные
        	if ((!window.paymentsJson.result.BuyInfo.UserInfo.Mail) || ((window.paymentsJson.result.BuyInfo.UserInfo.Mail == ""))) {
        	    console.log('saving data to Storage');
        	    localStorage.setItem('Userinfo.Mail', $('.jsEmailInput').val());
        	    localStorage.setItem('Userinfo.Phone', $('.jsPhoneInput').val());
        	}


        	

        	//  Варианты оплаты
        	//  id="Card" id="SberSpasibo" id="Reservation" id="PayByBonus" id="PayType_1"
        	var thisPayId = $('.pay_right_cards_card.active').attr('id');

        	
        	
        	
        	// 
        	
        	
        	submitTime = 3;
        	
        	console.log('jsGotoStep4 clicked ', );
        	
        	// event.stopPropagation();
            // event.preventDefault();
            
            // если нужно показать всплывашку 
            if (paymentsJson.result.FlagPopUpConfirmationData) {
                
                let $thisPopup = $('.payments_submit_wrap');

                $thisPopup.find('.tag_day').text(paymentsJson.result.SessionInfo?.Date_mobapp_day  ?? "");
                $thisPopup.find('.tag_time').text(paymentsJson.result.SessionInfo?.Date_mobapp_time ?? "");
                $thisPopup.find('.tag_city').text(window.city);
                $thisPopup.find('.tag_cinema').text(paymentsJson.result.CinemaInfo.Name);
                $thisPopup.find('.payments_submit_email').text($('.jsEmailInput').val());

                $('.payments_submit_wrap .jsPaymentsSubmit span').text("( " + submitTime + " )");
                $('.payments_submit_wrap .jsPaymentsSubmit').attr("disabled", true);
                changeSubmitTime();

                if ($(window).width() < 780) {
                    $('.payments_submit_wrap').css('display', 'flex');

                    $('.payments_submit_wrap').animate({
                        marginBottom: '0'
                    }, 500);

                } else {
                    $('.payments_submit_wrap').css('display', 'flex');
                }


                var obj = {
                    "method_type": "widget",
                    "method": "EmailValidate",
                    "params": {
                        "email": $('.jsEmailInput').val(),
                    }
                };

                console.log("ajax request EmailValidate", obj);



                $.ajax({
                    method: "POST",
                    data: JSON.stringify(obj),
                    url: widget.apiUrl2,
                    dataType: "json"
                }).done(function (data) {

                    console.log('ajax reply EmailValidate: ', data);
                    
                    
                    let thisEmail = $('.jsEmailInput').val();

                    console.log('MailDomainsNotValidation bool: ', (paymentsJson.result.MailDomainsNotValidation).every(word => !thisEmail.includes(word))); 

                    // если валидацию не прошел, и флаг что надо проверять стоит! 
                    if (
                        // если валидацию не прошел
                        data.error &&
                        
                        // флаг что надо проверять стоит!
                        paymentsJson.result.FlagPopUpConfirmationValidationMail &&
                        
                        // ни один домен не содержится в нашем ящике - значит надо проверять 
                        (paymentsJson.result.MailDomainsNotValidation).every(word => !(thisEmail).includes(word))
                    ) {
                        
                        $('.payments_submit_wrap .payments_submit_error_txt').text(data.error.message);
                        $('.payments_submit_error_outer').fadeIn();

                        clearTimeout(timerId);
                        $('.payments_submit_wrap .jsPaymentsSubmit').attr("disabled", true);

                        return;
                    } 




                }).fail(function () {
                    alert('Error 2788! Не удалось загрузить json!');
                });

            } 
            // если всплывашка не нужна - сразу вызываем оплату 
            else { 
                widget.gotoStep('step_preloader');
                widget.loadPayOrder()

            }
        	
        	
        	
        	
        	
        });













        // console.log('setEvents finished');
    },

    vipplayGotoBasket: async function(event = false) {
        // включаем preloader
        widget.showPreloader();


        // спец запрос для Vipplay
        var paymentsJson = await widget.requestsBeforeStep3Vipplay();

        // if (typeof paymentsJson === 'undefined'){
        //    widget.gotoStep('step_errorloading', "Ошибка 2317. Попробуйте купить билеты позднее");
        //    return;
        // };
        window.paymentsJson = paymentsJson;

        widget.initTimeCountdown();
        widget.initStep3(paymentsJson);
        history.pushState({ page: "step3_payment" }, "");
        widget.gotoStep('step3_payment');
    },

    toggleVodSeansSelector: function() {
        $(".vod_content_col_right_selector.seans_selector").toggleClass("active");
        $(".vod_seanses_wrap").toggle();
        $(".vod_seanses_warning").toggle();

    },

    toggleVodCinemasSelector: function() {
        $(".vod_cinema_search, .vod_cinema_group").toggle();
        $(".vod_content_col_right_selector.cinema_selector").toggleClass("active");
    },



    // скрыть/показать VOD календарь. Вынесено в глобальные, чтобы можно было вызывать из событий flatpickr
    toggleVodCalendarSelector: function() {
        // $(".vod_cinema_search, .vod_cinema_group").toggle();
        $(".vod_calendar").toggle();
        $(".vod_content_col_right_selector.calendar_selector").toggleClass("active");



        let $seansTemplate = $('div[jsVodSeansTemplate]').clone();
        $seansTemplate.removeAttr("jsVodSeansTemplate");
        // очищаем все ранее наполненные сеансы
        $(".vod_seans:not([jsVodSeansTemplate])").remove();

        // заполняем блок с сеансами
        // Проход по датам, ищем нужную
        if (window.vodJson.result.cinemas[widget.vod.cinemaId]) {
            window.vodJson.result.cinemas[widget.vod.cinemaId].dates.forEach(function(thisDate) {
                // console.log('thisDate: ', thisDate);
                if (thisDate.date == widget.vod.date) {
                    // проход по сеансам
                    thisDate.times.forEach(function(thisTime) {
                        // console.log('thisTime: ', thisTime);

                        var $thisSeansTemplate = $seansTemplate.clone();

                        $thisSeansTemplate.find('.vod_seans_time').text(thisTime.time);
                        if (thisTime.price)
                            $thisSeansTemplate.find('.vod_seans_price').text(`${thisTime.price} ₽`);
                        else
                            $thisSeansTemplate.find('.vod_seans_price').html(`&nbsp;`);

                        let $thisFormatsBlock = $thisSeansTemplate.find('.vod_seans_formats');
                        $thisFormatsBlock.empty();

                        thisTime.formats.forEach(function(thisFormat) {
                            $(`<div class="vod_seans_format">${thisFormat}</div>`).appendTo($thisFormatsBlock);
                        })
                        // let formats = '<div class="vod_seans_format">' + thisTime.formats.split(",").join('</div><div class="vod_seans_format">') + "</div>";
                        // $thisSeansTemplate.find('.vod_seans_formats').html(formats);

                        // запоняем аттрибуты для сеанса

                        $thisSeansTemplate.attr({
                            "data-sessionId": thisTime.sess_id,
                        });

                        $thisSeansTemplate.appendTo('.vod_seanses_wrap');
                        $thisSeansTemplate.show();

                    });
                }

            }); // foreach

        } // if



    },

	gtmSendPaymentInfo: function(params){
		if(typeof(app) == 'undefined') return;
		if( !widget.bGtmUseEvents ) {
			window.dataLayer = window.dataLayer || [];
			var listName = '';
			if(app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
			}

			var gtm_items = [];
			if(app?.globals?.gtm_buy_list_items){
				gtm_items = app.globals.gtm_buy_list_items;
			} else {
				return;
			}
			var gtm_obj = {
				'event': 'add_payment_info',
				'ecommerce': {
					'payment_type': params.payType,
					'items': gtm_items
				}
			};

			dataLayer.push(gtm_obj);
		}

	},

	gtmSendPurchaseInfo: function(params){

		window.dataLayer = window.dataLayer || [];
		if( !widget.bGtmUseEvents ) {
			var listName = '';
			if(typeof(app) == 'undefined') return;


			if(app && app.getStorageDataOnce && app?.globals) {
				var tmpListName = app.getStorageDataOnce('gtm-ga4-list-name');
				if(tmpListName && !app?.globals?.gtm_buy_list_name) {
					app.globals.gtm_buy_list_name = tmpListName;
				}
			}

			if(app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
			}


			var paymentsJson = params.reservationJson;

			var arrGenresList = [];
			if(paymentsJson?.result?.MovieInfo?.Genres) {
				arrGenresList = paymentsJson.result.MovieInfo.Genres.split(/\s*,\s*/);
			}

			var strFormatsList = "";
			if(paymentsJson?.result?.SessionInfo?.FormatsList) {
				strFormatsList = paymentsJson.result.SessionInfo.FormatsList.join(',');
			}

			var listName = '';
			if(app?.globals?.gtm_buy_list_name){
				listName = app.globals.gtm_buy_list_name;
			}

			var gtm_obj = {
				event: 'purchase',
				ecommerce: {
					currency: 'RUB',
					value: params.AllSum,
					transaction_id: params.OrderId,
					coupon: (params.coupon ? params.coupon : ""),
					items: []
				}
			};

			if(paymentsJson?.result?.BuyInfo?.TicketsList) {
				paymentsJson.result.BuyInfo.TicketsList.forEach(item => {
					gtm_obj.ecommerce.items.push({
						item_name: paymentsJson.result.MovieInfo.Movie_name,
						item_id:  (paymentsJson.result.MovieInfo.MOVIE_ID_UCS ? paymentsJson.result.MovieInfo.MOVIE_ID_UCS : paymentsJson.result.MovieInfo.id),
						item_category: arrGenresList,
						item_category2: strFormatsList,
						item_category3: paymentsJson.result.CinemaInfo.Name,
						item_category4: paymentsJson.result.SessionInfo.Session_time,
						item_list_name: listName,
						quantity: 1,
						price: item.Price
					});
				});
			}

			if(paymentsJson?.result?.BuyInfo?.BarList) {
				paymentsJson.result.BuyInfo.BarList.forEach(item => {
					gtm_obj.ecommerce.items.push({
						item_name: item.Name,
						item_id: item.ProductId,
						item_category: ["бар"],
						item_list_name: "виджет бар",
						quantity: item.ProductNumber,
						price: item.Price
					});
				});
			}




	// 		var gtm_items = [];
	// 		if(app?.globals?.gtm_buy_list_items){
	// 			gtm_items = app.globals.gtm_buy_list_items;
	// 		} else {
	// 			return;
	// 		}


			console.log('purchase', {gtm_obj});
			dataLayer.push(gtm_obj);
		} else {
			const paymentsJson = params.reservationJson;
			const gtmDataToSend = {
				allSum: params.AllSum,
				orderId: params.OrderId,
				coupon: (params.coupon ? params.coupon : ""),
				ticketsList: paymentsJson.result.BuyInfo.TicketsList,
				barList:  paymentsJson.result.BuyInfo.BarList,
				movieInfo: paymentsJson.result.MovieInfo,
			};

			document.dispatchEvent(new CustomEvent("gtm_purchase", {detail: gtmDataToSend}));

		}

	},

	gtmSendRefundInfo: function(params){
		if( !widget.bGtmUseEvents ) {
			window.dataLayer = window.dataLayer || [];
			var gtm_obj = {
				event: "refund",
				ecommerce: {
					transaction_id: params.OrderId
				}
			};


			dataLayer.push(gtm_obj);
		}

	},

    // Клик на геокинотеатре в карте yandex
    enableVodYandexMapsSelectButton: function(cinema_id) {
        $(".jsVodMapsYandexNextButton").prop("disabled", false);
        // console.log('cliked on yandex.maps id: ', cinema_id );
        let thisCinema = window.vodJson.result.cinemas[cinema_id];
        widget.vod.mapCinemaId = cinema_id;
        // console.log('thisCinema: ',      thisCinema);
        // Заполняем инфу о кинотеатре
        let $container = $(".vod_map_yandex_cinema_wrap");
        $container.find('.vod_map_yandex_cinema_name').text(thisCinema.name);
        $container.find('.vod_map_yandex_cinema_descr').text(thisCinema.address);
        let formats = "<span>" + thisCinema.formats.split(",").join("</span><span>") + "</span>";
        // console.log('formats: ', formats);
        $container.find('.vod_map_yandex_cinema_formats').html(formats);

    },


};





// Инициализация виджета
// widget.initWidget(6322377);
// widget.showStep4();
// widget.cancelPayment();

// widget.showSberPayment();


// отладка - делаем объект глобальным
window.widget = widget;

// Сергей Аношкин: подгрузка внешних функций
if (typeof(app) != 'undefined' &&
    typeof(app.service) != 'undefined' &&
    typeof(app.service.arrPayEvents) != 'undefined' &&
    Array.isArray(app.service.arrPayEvents) &&
    app.service.arrPayEvents.length > 0
)
    app.service.arrPayEvents.forEach(item => { item(); });
// конец подгрузка внешних функций






// });




function touch2Mouse(e) {
    console.log('touch2mouse exec');
    var theTouch = e.changedTouches[0];
    var mouseEv;

    switch (e.type) {
        case "touchstart":
            mouseEv = "mousedown";
            break;
        case "touchend":
            mouseEv = "mouseup";
            break;
        case "touchmove":
            mouseEv = "mousemove";
            break;
        default:
            return;
    }

    var mouseEvent = document.createEvent("MouseEvent");
    mouseEvent.initMouseEvent(mouseEv, true, true, window, 1, theTouch.screenX, theTouch.screenY, theTouch.clientX, theTouch.clientY, false, false, false, false, 0, null);
    theTouch.target.dispatchEvent(mouseEvent);

    e.preventDefault();
}



function getWordSeats(placesNum) {
    var add_str = " билет";

    var word_length = placesNum + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " билета";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " билетов";
    if (/1[0-9]$/.test(word_length)) add_str = " билетов";
    return word_length + add_str;

}

function getWordDays(placesNum) {
    var add_str = " день";

    var word_length = placesNum + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " дня";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " дней";
    if (/1[0-9]$/.test(word_length)) add_str = " дней";
    return word_length + add_str;
}

function getWordDays2(placesNum) {
    var add_str = " дня";

    var word_length = placesNum + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " дня";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " дней";
    if (/1[0-9]$/.test(word_length)) add_str = " дней";
    return word_length + add_str;

}


function getWordGoods(goodsNum, price) {
    // console.log('getWordGoods goodsNum, price: ', goodsNum, price);

    var add_str = " товар";
    price = price.toString().replace(/.{3}$/, ' $&');

    var word_length = goodsNum + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " товара";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " товаров";
    if (/1[0-9]$/.test(word_length)) add_str = " товаров";
    return price + "&nbsp;₽ за " + word_length + add_str;

}

function getWordBonusOnly(bonusNum) {
    // console.log('getWordGoods goodsNum, price: ', goodsNum, price);

    var add_str = " бонус";

    var word_length = bonusNum.toLocaleString() + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " бонуса";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " бонусов";
    if (/1[0-9]$/.test(word_length)) add_str = " бонусов";
    return word_length + add_str;

}

function getWordGoodsOnly(goodsNum) {
    // console.log('getWordGoods goodsNum, price: ', goodsNum, price);

    var add_str = " товар";

    var word_length = goodsNum + "";
    if (/[02-9]{0,1}[2-4]$/.test(word_length)) add_str = " товара";
    if (/[02-9]{0,1}[5-90]$/.test(word_length)) add_str = " товаров";
    if (/1[0-9]$/.test(word_length)) add_str = " товаров";
    return word_length + add_str;

}

// Вылидация email
function validateEmail(email) {

    var errorFlag = false;
    //  проверяем ошибочные email
    let emailArr = [/@mail.ry$/, /@mail.ri$/, /@mial.ru$/, /@gmail.ru$/, /@gmail.con$/, /@gmail.co$/, /@gmal.com$/, /@yandec.ru$/, /@yndex.ru$/, /@yndex.ry$/, /@yadex.ru$/, /@yansex.ru$/, /@ramler.ru$/, /@indox.ru$/,
        /@fmail.com$/,
        /@mal.ru$/,
        /@bl.ru$/,
        /@gamil.com/,
        /@yanadrx.ru/,
        /@jandex.ru/,
        /@yandrx.ru/,
        /@msil.ru/,
        /@gcom.ru/,
        /@yangexc.ru/,
        /@gaiml.com/,
        /@gnail.com/,
        /@gmaio.com/,
        /@rambler.ri/,
        /@maul.ru/,
        /@mail.rul/,
        /@yandex.eu/,
        /@ibox.ru/,
        /@ydex.ru/,
        /@yanded.ru/,
        /@gmaul.com/,
        /@uandex.ru/,
        /@yamdex.ru/,
        /@bk.ry/,
        /@invox.ru/,
        /@qmail.com/,
        /@ayndex.ru/,
        /@yaundex.ru/,
        /@gmail.vom/,
        /@meil.ru/,
        /@mail.rut/,
        /@gmsil.com/


    ];
    emailArr.forEach(function(thisRegexp) {
        if (thisRegexp.test(email)) {
            errorFlag = true;
        }
    })
    if (errorFlag) return false;

	// старая проверка
    // var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    var re = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;

	var ret = false;
    ret = re.test(String(email).toLowerCase());

	if( /\+/.test(email) ) {
		return false;
	}

	if(/@\-/.test(email)) {
		return false;
	}

	if(/@.*\-$/.test(email)) {
		return false;
	}

	if(/~/.test(email)) {
		return false;
	}

	if(/\?/.test(email)) {
		return false;
	}


    return ret;
}



// Drag указателя сбер спасибо -----------------------

function dragElement() {

    console.log('start dragElement ');

    var deltaX = 0,
        pos2 = 0,
        thisX = 0,
        pos4 = 0;
    var sliderWidth = $('.sber_block_slider_wrap').width();
    var $sliderPointer = $('.sber_block_slider_pointer');

    console.log('sliderWidth: ', sliderWidth);

    var elmnt = document.getElementById("jsSberSliderPointer");
    // elmnt.onmousedown = dragMouseDown;
    dragMouseDown();
    var level = 0;
    var prevLevel = 0;

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        thisX = e.clientX;
        // pos4 = e.clientY;
        document.onmouseup = stopDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        deltaX = e.clientX - thisX;
        // pos2 = pos4 - e.clientY;
        thisX = e.clientX;
        // pos4 = e.clientY;

        // ограничения уезда влево вправо
        if (elmnt.offsetLeft + deltaX > sliderWidth) return;
        if (elmnt.offsetLeft + deltaX < 0) return;

        // получаем уровень на который попали. 32 = margin-left + margin-right
        level = Math.round(elmnt.offsetLeft / (sliderWidth / (widget.sberSpasiboArr.length - 1)));
        // console.log('level: ', level);

        // Уровень сменился
        if (level != prevLevel) {
            prevLevel = level;
            // console.log('widget.sberSpasiboArr: ', widget.sberSpasiboArr[level]);
            // $('.sber_block_bonus_text').text(widget.sberSpasiboArr[level].SummSaving);
            $('.sber_block_header_sum_num').text(widget.sberSpasiboArr[level].SummSaving);

            widget.discountCode = widget.sberSpasiboArr[level].DiscountCode;

            widget.addDiscount("Бонусы от СберСпасибо",
                widget.sberSpasiboArr[level].SummSaving,
                widget.sberSpasiboArr[level].SummWithDiscount,
                'SberSpasibo'
            );


        }


        elmnt.style.left = (elmnt.offsetLeft + deltaX) + "px";
        //  пропорция, чтобы попасть в растягивающийся слайдер 466 - это 100%
        $sliderPointer.css('background-position', (-elmnt.offsetLeft * (466 / sliderWidth)) + 'px center');



    }

    function stopDragElement() {
        /* остановка Drag */
        document.onmouseup = null;
        document.onmousemove = null;
    }
} // drag на указатели спасибо


// history.pushState({page: "step1"}, "title 1", "")
// history.pushState({page: "step2_bar"}, "title 2", "")
// history.pushState({page: "step3_payment"}, "title 3", "")


function iOS() {
    return [
            'iPad Simulator',
            'iPhone Simulator',
            'iPod Simulator',
            'iPad',
            'iPhone',
            'iPod'
        ].includes(navigator.platform)
        // iPad on iOS 13 detection
        ||
        (navigator.userAgent.includes("Mac") && "ontouchend" in document)
}

function iOS12() {
    return /12_\d/.test(navigator.userAgent)
}


// Функция получения куки
function getCookie(name) {
    var value = "; " + document.cookie,
        parts = value.split("; " + name + "=");
    if (parts.length == 2) return parts.pop().split(";").shift();
}

// получить место слева от текущего
function findLeftPlace(thisPlace) {

    // расстояние между местами, ищем минимальное
    let deltaInPlaces = 100;
    let foundPlace;

    // первый проход, считаем расстояние между сиденьями, чтобы определить, где "проход"
    let distanceBetweenSeats = 200;
    for (var tmpPlace of window.hallplanJson.result.HallPlan.Place) {
        // console.log('thisPlace[X]: ', thisPlace['X']); 
        // console.log('tmpPlace[X]: ', tmpPlace['X']); 
        
      if (thisPlace['Row'] == tmpPlace['Row'] &&
          thisPlace['PlaceID'] != parseInt(tmpPlace['ID']) &&
          Math.abs(thisPlace['X'] - tmpPlace['X']) < distanceBetweenSeats
      ) {
        //   console.log(`thisPlace['X'] - tmpPlace['X']: `, Math.abs(thisPlace['X'] - tmpPlace['X'])); 
          distanceBetweenSeats = Math.abs(thisPlace['X'] - tmpPlace['X']);
      }
    }

    console.log(`[findLeftPlace] min distanceBetweenSeats =  ${distanceBetweenSeats}`);

    for (let tmpPlace of window.hallplanJson.result.HallPlan.Place){
    	  // если место левее, и расстояние минимально - запоминаем место
    	  if (thisPlace['Row'] == tmpPlace['Row'] &&
    	      tmpPlace['Place'] < thisPlace['Place'] &&
              thisPlace['Place'] - tmpPlace['Place'] < deltaInPlaces
              // вот тут проверяем, что место НЕ через проход
              && Math.abs(thisPlace['X'] - tmpPlace['X']) <  distanceBetweenSeats*1.5
    	  ){
    	    deltaInPlaces = thisPlace['Place'] - tmpPlace['Place'];
    	    foundPlace = tmpPlace;
    	  }
	}
	// console.log('findLeftPlace: ', foundPlace);
	return foundPlace;

}

// получить место справа от текущего
function findRightPlace(thisPlace) {

  // расстояние между местами, ищем минимальное
    let deltaInPlaces = 100;
    let foundPlace;

    // первый проход, считаем расстояние между сиденьями, чтобы определить, где "проход"
    let distanceBetweenSeats = 200;

    
    for (var tmpPlace of window.hallplanJson.result.HallPlan.Place) {
      if (thisPlace['Row'] == tmpPlace['Row'] &&
          thisPlace['PlaceID'] != parseInt(tmpPlace['ID']) &&
          Math.abs(thisPlace['X'] - tmpPlace['X']) < distanceBetweenSeats
      ){
          distanceBetweenSeats = Math.abs(thisPlace['X'] - tmpPlace['X']);
      }
    }

    console.log(`[findRightPlace] min distanceBetweenSeats =  ${distanceBetweenSeats}`);

    


  for (let tmpPlace of window.hallplanJson.result.HallPlan.Place){
    // если место левее, и расстояние минимально - запоминаем место
    if (thisPlace['Row'] == tmpPlace['Row'] &&
        tmpPlace['Place'] > thisPlace['Place'] &&
        tmpPlace['Place'] - thisPlace['Place'] < deltaInPlaces
        // вот тут проверяем, что место НЕ через проход
        && Math.abs(thisPlace['X'] - tmpPlace['X']) < distanceBetweenSeats * 1.5

    ){
      deltaInPlaces = tmpPlace['Place'] - thisPlace['Place'] ;
      foundPlace = tmpPlace;
    }
  }
  // console.log('findRightPlace: ', foundPlace);
  return foundPlace;
}


// проверка на места без бырок
function checkBadPlace(thisPlace){

    // финальная логика проверка на дырки:
    //
    // случаи когда предупреждение выводим всегда (и при выборе места и при "продолжить"):
    // 1. Дырка рядом с занятыми, одиночное выделение
    // 2. Дырка с краю зала,  одиночное выделение
    // 3. Дырка в центре выделенных, одиночное выделение
    //
    // случаи когда предупреждение выводим только в конце (при клике на "продолжить"):
    // 4. Дырка рядом с занятыми, последовательное выделение
    // 5. Дырка с краю зала,  последовательное выделение
    // 6. Дырка в центре выделенных, последовательно выделение
    //
    // случаи когда разрешаем покупку (исключения):
    // 7.  Дырка рядом с занятым, когда 2 свободных места между занятыми местами
    //


    // status == 1 - место свободно, status!=1 - место занято
    let foundBadPlace = false;
    let leftPlace = findLeftPlace(thisPlace);
    let rightPlace = findRightPlace(thisPlace);

    console.log('checkBadPlace ---------- ', ); 
    console.log('thisPlace: ', thisPlace); 
    console.log('leftPlace: ', leftPlace); 
    console.log('rightPlace: ', rightPlace); 





    let secondLeftPlace;
    if (leftPlace !== undefined) {
        leftPlace['PlaceID'] = leftPlace['ID'];
        secondLeftPlace = findLeftPlace(leftPlace);
        console.log('secondLeftPlace: ', secondLeftPlace); 
    }
    if (leftPlace !== undefined && secondLeftPlace !== undefined ){
      // если левое - свободно, а левое второе - НЕ свободно.
      if (leftPlace['Status'] == "1" && secondLeftPlace['Status'] != "1" ){
        console.warn('у места слева - дырка!');
        foundBadPlace = true;
        // если место левее уже  выбрано - разрешаем выбрать это, т.к. уже дырки не будет
        if (widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == leftPlace['ID'])){
          foundBadPlace = false;
          console.warn('разрешаем, т.к. есть выбранное место слева');
        }
      }
    }



    // проверяем, что не оставили пустым крайнее левое место
    // if (leftPlace !== undefined && secondLeftPlace === undefined ){
    //   // если левое - свободно и крайнее, и не в корзине
    //   if (leftPlace['Status'] == "1" && !(widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == leftPlace['ID']))){
    //     console.warn('у места слева - дырка, крайнее место!');
    //     foundBadPlace = true;
    //   }
    // }









    // проверяем, нет ли дырки в одно место справа (увеличиваем  места)

    let secondRightPlace;
    if (rightPlace !== undefined) {
        rightPlace['PlaceID'] = rightPlace['ID'];
        secondRightPlace = findRightPlace(rightPlace);
        console.log('secondRightPlace: ', secondRightPlace); 
    }
    if (rightPlace !== undefined && secondRightPlace !== undefined ){
      // если правое - свободно, а правое второе - НЕ свободно
      if (rightPlace['Status'] == "1" && secondRightPlace['Status'] != "1"){
        console.warn('у места справа - дырка!');
        foundBadPlace = true;
        // если место правее уже выбрано - разрешаем выбрать это, т.к. уже дырки не будет
         if (widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == rightPlace['ID'])){
          foundBadPlace = false;
          console.warn('разрешаем, т.к. есть выбранное место слева');
        }

      }
    }





    // проверяем, что не оставили пустым крайнее правое место
    // if (rightPlace !== undefined && secondRightPlace === undefined ){
    //   // если левое - свободно и крайнее, и не в корзине
    //   if (rightPlace['Status'] == "1" && !(widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == rightPlace['ID']))){
    //     console.warn('у места справа - дырка, крайнее место!');
    //     foundBadPlace = true;
    //   }
    // }




    // дырка посредине слева между выделенными местами
    if (
    	leftPlace !== undefined &&
    	secondLeftPlace !== undefined &&
    	leftPlace['Status'] == "1" &&
    	secondLeftPlace['Status'] == "1"&&
    	!(widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == leftPlace['ID'])) &&
    	widget.ticketsBasket.some(tmpTicket => tmpTicket['PlaceID'] == secondLeftPlace['ID'])
    	){
      console.warn('дырка слева между выделенными местами');
      foundBadPlace = true;
    }



    // Костыль: если 2 места рядом, а вокруг - занятые места
    // Ситуация 1: если левое - свободно (дырка ), в второе левое  - НЕ свободно, и справа НЕ свободно
    if (leftPlace !== undefined && secondLeftPlace !== undefined && rightPlace !== undefined){
      if (leftPlace['Status'] == "1" && secondLeftPlace['Status'] != "1" && rightPlace['Status'] != "1"){
        console.warn('исключение:  слева дырка -- разрешаем выделение с дырками');
        foundBadPlace = false;
      }
    }
    // Ситуация 2: если правое - свободно (дырка ), второе правое  - НЕ свободно, и левое НЕ свободно
    if (rightPlace !== undefined && secondRightPlace !== undefined && leftPlace !== undefined){
      if (rightPlace['Status'] == "1" && secondRightPlace['Status'] != "1" && leftPlace['Status'] != "1"){
        console.warn('исключение: справа дырка -- разрешаем выделение с дырками');
        foundBadPlace = false;
      }
    }

    return foundBadPlace;

}
