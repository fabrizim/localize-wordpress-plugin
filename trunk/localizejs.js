!function(a){if(!a.Localize){a.Localize={};for(var e=["translate","untranslate","phrase","initialize","translatePage","setLanguage","getLanguage","detectLanguage","getAvailableLanguages","untranslatePage","bootstrap","prefetch","on","off"],t=0;t<e.length;t++)a.Localize[e[t]]=function(){}}}(window);

if (PROJECT_KEY) {
	Localize.initialize({ 
		key: PROJECT_KEY, 
		rememberLanguage: true,
                blockedIds: ['wpadminbar'],
	});
}

function urlFilter(url) {
    return url.replace(/\/+/g, '/');
}

//============================================================================
// Custom script
//============================================================================

if(URL_OPTIONS=='1') {
    
    var pathArr = window.location.pathname.split('/');
    var search = window.location.search;
    var lang = pathArr[1];

    if(AVAILABLE_LANGUAGES.includes(lang)) {
        pathArr.splice(0,2);
    }

    var finalPath = pathArr.join('/');
	finalPath = finalPath + search;

} else if(URL_OPTIONS=='2') {
    
    var hostname = location.hostname.split('.');
    var lang = hostname[0];
    
    if(AVAILABLE_LANGUAGES.includes(lang)) {
        hostname.shift();
    }
    
    var hostNameFinal = hostname.join('.');
    
}

if(lang===""||(!AVAILABLE_LANGUAGES.includes(lang))) {
    
    lang = DEFAULT_LANGUAGE;
}
    
Localize.setLanguage(lang);

Localize.on('setLanguage', function(data, event) {

    if(localStorage.getItem('loadedLang') !== data.to&&URL_OPTIONS=='1') {
    
        localStorage.setItem('loadedLang', data.to);
   
            if(data.to!=DEFAULT_LANGUAGE) {

                if(finalPath!="") {

                    window.location.href=urlFilter('/'+data.to+"/"+finalPath);
                    
                }

            } else if(data.to===DEFAULT_LANGUAGE) {

                if(finalPath!=""&&finalPath!="/") {

                    window.location.href=urlFilter("/"+finalPath);

                } else {

                    window.location.href=urlFilter("/");

                }

            }


    }

    if(localStorage.getItem('loadedLang') !== data.to&&URL_OPTIONS=='2') {
        
        localStorage.setItem('loadedLang', data.to);

            if(AVAILABLE_LANGUAGES.includes(data.to)) {
                
                if(data.to == DEFAULT_LANGUAGE) {
                    
                    window.location.href=location.protocol+"//"+hostNameFinal+window.location.pathname;
                    
                } else {
                    
                    window.location.href=location.protocol+"//"+data.to+"."+hostNameFinal+window.location.pathname;
                }
               
            }

    }
    
});
