<?php
if ( !class_exists('Localize_API')) {

    class Localize_API
    {
        function getAvailableLangs()
        {

            $project_key = get_option('project_key');

            $args = ['headers' => ['Content-Type: application/json']];

            $response = wp_remote_get("https://global.localizecdn.com/api/lib/" . $project_key . "/t?v=000&requestor=wp", $args);
            return json_decode(wp_remote_retrieve_body($response));
        }
    }
}