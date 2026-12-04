$root = "C:\Users\施汪杰\Doubao\chats\2026-11-30\new-chat"
$run = Get-Content "$root\run.json" -Raw -Encoding UTF8 | ConvertFrom-Json
$keep = @()
foreach ($o in $run.receipts.observe) {
  if ($o.url -notlike "doc/*") { $keep += $o }
}
$run.receipts.observe = $keep
$json = $run | ConvertTo-Json -Depth 100
[System.IO.File]::WriteAllText("$root\run.json", $json, (New-Object System.Text.UTF8Encoding($false)))
"observe kept=$($keep.Count)"
