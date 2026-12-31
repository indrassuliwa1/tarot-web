# Download 78 RWS card scans from Wikimedia Commons (public domain)
$ErrorActionPreference = "Continue"
$OUT = Join-Path (Get-Location) "public\cards"
New-Item -ItemType Directory -Force $OUT | Out-Null

$majors = @{
  "the-fool"="RWS_Tarot_00_Fool.jpg"; "the-magician"="RWS_Tarot_01_Magician.jpg";
  "the-high-priestess"="RWS_Tarot_02_High_Priestess.jpg"; "the-empress"="RWS_Tarot_03_Empress.jpg";
  "the-emperor"="RWS_Tarot_04_Emperor.jpg"; "the-hierophant"="RWS_Tarot_05_Hierophant.jpg";
  "the-lovers"="RWS_Tarot_06_Lovers.jpg"; "the-chariot"="RWS_Tarot_07_Chariot.jpg";
  "strength"="RWS_Tarot_08_Strength.jpg"; "the-hermit"="RWS_Tarot_09_Hermit.jpg";
  "wheel-of-fortune"="RWS_Tarot_10_Wheel_of_Fortune.jpg"; "justice"="RWS_Tarot_11_Justice.jpg";
  "the-hanged-man"="RWS_Tarot_12_Hanged_Man.jpg"; "death"="RWS_Tarot_13_Death.jpg";
  "temperance"="RWS_Tarot_14_Temperance.jpg"; "the-devil"="RWS_Tarot_15_Devil.jpg";
  "the-tower"="RWS_Tarot_16_Tower.jpg"; "the-star"="RWS_Tarot_17_Star.jpg";
  "the-moon"="RWS_Tarot_18_Moon.jpg"; "the-sun"="RWS_Tarot_19_Sun.jpg";
  "judgement"="RWS_Tarot_20_Judgement.jpg"; "the-world"="RWS_Tarot_21_World.jpg"
}
$court = @{ 11="Page"; 12="Queen"; 13="Knight"; 14="King" }
$suits = @{ "wands"="Wands"; "cups"="Cups"; "swords"="Swords"; "pentacles"="Pents" }

$map = [ordered]@{}
foreach ($k in $majors.Keys) { $map[$k] = $majors[$k] }
foreach ($s in $suits.Keys) {
  for ($n = 1; $n -le 14; $n++) {
    if ($n -le 10) { $map["$s-$n"] = "$($suits[$s]){0:D2}.jpg" -f $n }
    else { $map["$s-$n"] = "$($suits[$s])$n.jpg" }
  }
}

$ok = 0; $fail = @()
foreach ($id in $map.Keys) {
  $file = $map[$id]
  $dest = Join-Path $OUT "$id.jpg"
  if (Test-Path $dest) { $ok++; continue }
  $url = "https://commons.wikimedia.org/wiki/Special:FilePath/$file`?width=480"
  try {
    Invoke-WebRequest -UseBasicParsing -Uri $url -OutFile $dest -TimeoutSec 30
    $ok++
  } catch {
    $fail += "$id ($file)"
  }
}
Write-Output "OK: $ok / $($map.Count)"
if ($fail.Count) { Write-Output "FAIL:"; $fail | ForEach-Object { Write-Output " - $_" } }
