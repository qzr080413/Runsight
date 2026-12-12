@echo off
rem Double-click this file to start the app. All text here stays ASCII on purpose:
rem cmd reads this file in the local ANSI code page, so Chinese names would break.
start "" wscript.exe "%~dp0launch.vbs" %*
exit