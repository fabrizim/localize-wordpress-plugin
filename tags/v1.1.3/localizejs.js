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

function setLanguageByQueryParams(lng) {  
    
    var url = new URL(window.location.href);

    var query_string = url.search;

    var search_params = new URLSearchParams(query_string); 

    // new value of "lang" is set here if not exists
    if(!search_params.has('lang'))
        search_params.set('lang', lng);

    url.search = search_params.toString();

    var new_url = url.toString();
    console.log(new_url);
    return new_url;

}

function removeLanguageByQueryParams() {  
    
    var url = new URL(window.location.href);

    var query_string = url.search;

    var search_params = new URLSearchParams(query_string); 
    
    // new value of "lang" is set here if not exists
    if(search_params.has('lang'))
        search_params.delete('lang');
    
    var searchString = decodeURIComponent(search_params.toString());
    var newUrl = (searchString ? '?' : '' ) + searchString;

    // change the search property of the main url
    url.search = newUrl;
    
    // the new url string
    var new_url = url.toString();

    return new_url;

}

function getLanguageFromQueryParams() {  
    
    var url = new URL(window.location.href);

    var query_string = url.search;

    var search_params = new URLSearchParams(query_string); 
    
    return search_params.get('lang');

}

function getAllQueryParams(){
    var url = new URL(window.location.href);

    var query_string = url.search;
    
    return query_string;
}

//============================================================================
// Custom script
//============================================================================

if(URL_OPTIONS=='1') {
    
	var pathArr = window.location.pathname.split('/');
	var search = window.location.search;
    
    if(localize_conf.permalink_plain=='1') {
        var lang = getLanguageFromQueryParams();
    } else {
        var lang = pathArr[1];
    }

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

                if(localize_conf.permalink_plain=='1') {

                    window.location.href=setLanguageByQueryParams(data.to);

                }
                else if(finalPath!="") {

                    window.location.href=urlFilter('/'+data.to+"/"+finalPath);
                    
                }

            } else if(data.to===DEFAULT_LANGUAGE) {

            if(localize_conf.permalink_plain=='1') {

                window.location.href=removeLanguageByQueryParams();

            } else if(finalPath!=""&&finalPath!="/") {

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
                    if(localize_conf.permalink_plain=='1') {
                        window.location.href=location.protocol+"//"+hostNameFinal+getAllQueryParams();
                    } else {
                        window.location.href=location.protocol+"//"+hostNameFinal+window.location.pathname;
                    }
                    
                } else {
                    if(localize_conf.permalink_plain=='1') {
                        window.location.href=location.protocol+"//"+data.to+"."+hostNameFinal+getAllQueryParams();
                    } else {
                        window.location.href=location.protocol+"//"+data.to+"."+hostNameFinal+window.location.pathname;
                    }
                }
               
            }

    }
    
});