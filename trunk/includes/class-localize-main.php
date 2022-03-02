<?php
if ( !class_exists('Localize_Main')) {
    class Localize_Main
    {
        public function detectLanguage($seoType, $langs)
        {
            if ($seoType === 1) {
                // check URL for language suffix
                preg_match('/\/(.*?)\//', parse_url(get_permalink(), PHP_URL_PATH), $link);
                if (array_search($link[1], $langs) !== false) {
                    return $link[1];
                }
            }
            return false;
        }
    }
}