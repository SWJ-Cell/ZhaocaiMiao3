$root = "C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat"
$f = "$root\doc\canvas-a.html"
$html = Get-Content $f -Raw -Encoding UTF8
$cat = (Get-Content "$root\app\doc\img\cat-hero.b64.txt" -Raw).Trim()
$goal = (Get-Content "$root\app\doc\img\goal-travel.b64.txt" -Raw).Trim()
$html = $html.Replace('src="assets/cat-hero.jpg"', 'src="' + $cat + '"')
$html = $html.Replace('src="assets/goal-travel.jpg"', 'src="' + $goal + '"')
[System.IO.File]::WriteAllText($f, $html, (New-Object System.Text.UTF8Encoding($false)))
"done"
