' Start the local study service hidden, then open it as an app window.
' Extra arguments are passed to server.ps1, e.g.:
'   wscript launch.vbs -NoBrowser -Port 18999
Option Explicit

Dim fso, sh, dir, ps, cmd, pf, i
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")

dir = fso.GetParentFolderName(WScript.ScriptFullName)

ps = sh.ExpandEnvironmentStrings("%SystemRoot%") & "\System32\WindowsPowerShell\v1.0\powershell.exe"
pf = sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\PowerShell\7\pwsh.exe"
If fso.FileExists(pf) Then ps = pf

cmd = """" & ps & """ -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & dir & "\server.ps1"" -Root """ & dir & """"
For i = 0 To WScript.Arguments.Count - 1
  cmd = cmd & " " & WScript.Arguments(i)
Next

sh.Run cmd, 0, False