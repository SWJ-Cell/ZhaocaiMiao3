$root = "C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat"
$f = "$root\doc\canvas-a.html"
$lines = Get-Content $f -Encoding UTF8
# 保留 1..313 与 365..end（1-based），删除 314..363
$keep = $lines[0..312] + $lines[364..($lines.Count-1)]
[System.IO.File]::WriteAllText($f, ($keep -join "`n"), (New-Object System.Text.UTF8Encoding($false)))
"done count=$($keep.Count)"
