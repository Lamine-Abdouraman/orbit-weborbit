<?php
// Vorlage: als kontakt-config.php direkt neben kontakt.php auf den Server legen
// (NICHT ins Repository – die echte Datei steht in .gitignore).
// Ohne Passwort verschickt kontakt.php über PHP mail().
return [
    'host' => 'smtp.hostinger.com',
    'port' => 465,
    'user' => 'office@weborbit.at',
    'pass' => '',
];
