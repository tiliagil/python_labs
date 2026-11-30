const sber_oidc = {
	client_id: '27b9014d-74ca-4839-a504-b220c1f0b7f9',
	client_type: 'PRIVATE',
	redirect_uri: location.origin + '/authpage/',
	scope: 'openid name email mobile offline_access gender birthdate',
	response_type: 'code',
};

async function getStateNonce(sber_oidc){
	const data = await postData('/cgi-bin/pay.pl', {method: "GetStateNonce"});
	sber_oidc.state = data?.result?.state;
	sber_oidc.nonce = data?.result?.nonce;
}


async function startAuthSberID(){
	if( !await isAuthSberIdUser() ) {
		await getStateNonce(sber_oidc);
		ShowSberIdAuthButton();
	} else {
		// ShowSberIdBalanceData();
	}

}

async function isAuthSberIdUser() {
	const authCookieValue = getCookie("k_sessionId");
	if( !authCookieValue ) return false;
	const balanceData = await GetUserBalanceData();

	if( !balanceData ) return false;
	if(balanceData?.status) return true;
	return false;
}

function generateUUID() { // Public Domain/MIT
    var d = new Date().getTime();//Timestamp
    var d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now()*1000)) || 0;//Time in microseconds since page-load or 0 if unsupported
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16;//random number between 0 and 16
        if(d > 0){//Use timestamp until depleted
            r = (d + r)%16 | 0;
            d = Math.floor(d/16);
        } else {//Use microseconds since page-load if supported
            r = (d2 + r)%16 | 0;
            d2 = Math.floor(d2/16);
        }
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}

async function LogoutSberIdUser() {
	const data = await postUserData({
		method: "LogoutSberIdUser",
		params: {}

	});

	if( data.status ) {
		document.querySelector('#sbid_container').innerHTML = "";
		ShowSberIdAuthButton();
	}
}


async function ShowSberIdAuthButton() {



	const sdk = new SberidSDK({
		baseUrl: "https://id.sber.ru",
		oidc: sber_oidc,
		personalization: false,
		container: "#sbid_container",
		debug: false,
		buttonProps: {
			stretched: true,
			size: "lg",
		}
	});


	sdk.init().then(sdk => {});
}

async function postUserData(data) {
	return postData('/cgi-bin/pay.pl', data);
}


async function postData(url, data) {
	try {
		const response = await fetch(url, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
				body: JSON.stringify(data)
			});

		if (!response.ok) {
			throw new Error(`Ошибка: ${response.status}`);
		}

		return await response.json();

	} catch (error) {
		console.error('Ошибка POST запроса:', error);

	}
};


async function authSberIdUserShort(code, state, redirect_uri){
	const dataToSend = {
		method: "AuthSberIdUser",
		params: {
			code,
			state,
			redirect_uri
		}
	};

	try {
		const data = await postUserData(dataToSend)
		// console.log("authUserData 111", data?.result)
		createCookie("k_sessionPhone", 	data.result.Phone, 365);

		return data;
	} catch(error) {
		console.error('Failure:', error);
	}
	return {};
}


async function authSberIdUser(code, state, nonce, redirect_uri) {
	const dataToSend = {
		method: "AuthSberIdUser",
		params: {
			code,
			state,
			nonce,
			redirect_uri
		}
	};

	try {
		const data = await postUserData(dataToSend)
		console.log(111, {data});
		if( data?.result ) {
			// document.querySelector('#sbid_container').innerHTML = "";
			// ShowSberIdBalanceData();
		} else {
			// document.querySelector('#sbid_container').innerHTML = "";
			ShowSberIdAuthButton();
		}
		console.log({authUserData: data})
	} catch(error) {
		console.error('Failure:', error);
	}
}

async function ShowSberIdBalanceData() {
	console.log('ShowSberIdBalanceData');
	const balanceData = await GetUserBalanceData();

	if( !balanceData.status ) {
		document.querySelector("#sbid_container").innerHTML = 'Ошибка получения данных пользователя в системе СберСпасибо';
		document.querySelector("#sbid_container").innerHTML += ' <a href="javascript:void(0)" onclick="LogoutSberIdUser()">Выйти</a>';
	}

	if(balanceData.participationStatus == "PARTICIPANT") {
		document.querySelector("#sbid_container").innerHTML = 'Баланс ' + balanceData?.balance + ' р.';
		document.querySelector("#sbid_container").innerHTML += ' <a href="javascript:void(0)" onclick="LogoutSberIdUser()">Выйти</a>';
		
	}
	if(balanceData.participationStatus == "READY_FOR_REGISTRATION") {
		document.querySelector("#sbid_container").innerHTML = 'Необходима регистрация в системе СберСпасибо';
		document.querySelector("#sbid_container").innerHTML += ' <a href="javascript:void(0)" onclick="LogoutSberIdUser()">Выйти</a>';

		const x = await RegisterSberSpasiboClient();
	}

	if( !balanceData.participationStatus ) {
		document.querySelector("#sbid_container").innerHTML = 'Ошибка получения данных пользователя в системе СберСпасибо';
		document.querySelector("#sbid_container").innerHTML += ' <a href="javascript:void(0)" onclick="LogoutSberIdUser()">Выйти</a>';

	}

}

async function RegisterSberSpasiboClient(){
	return await postUserData({method: "RegisterUserSberSpasiboClient", params: {
		"LOYALTY-AGREEMENT": "1",
		TOS_VERSION: "RA0000;ANA0000",
		NOTICE_PERMISSION: "0",
	}});
}


// if(window.opener) {
// 	createSberidSDK.successWindowListener();
// }

async function GetUserBalanceData() {
	return {participationStatus: "PARTICIPANT", balance: 0, status: true};
	const dataToSend = {
		method: "GetUserBalanceData",
		params: {}
	};

	try {
		const data = await postUserData(dataToSend)
		return data;
	} catch(error) {
		console.error('Failure:', error);
	}
}

// document.addEventListener("DOMContentLoaded", start);
