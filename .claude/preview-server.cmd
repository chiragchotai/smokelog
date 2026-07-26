@echo off
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d C:\BruteQuit
call "C:\Program Files\nodejs\npm.cmd" run preview -- --host
