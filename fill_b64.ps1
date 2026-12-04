$root = "C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat"
$html = Get-Content "$root\doc\canvas-b.html" -Raw -Encoding UTF8
$goal = (Get-Content "$root\app\doc\img\goal-travel.b64.txt" -Raw).Trim()
$old = '<img src="" alt="">'
$new = '<img src="' + $goal + '" alt="goal">'
$html = $html.Replace($old, $new)
[System.IO.File]::WriteAllText("$root\doc\canvas-b.html", $html, (New-Object System.Text.UTF8Encoding($false)))
"done"
