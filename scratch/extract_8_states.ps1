$states = @('tamil-nadu', 'rajasthan', 'kerala', 'karnataka', 'maharashtra', 'gujarat', 'punjab', 'west-bengal')
$content = Get-Content 'c:\Projects\Tourist-Website\src\data\statesData.js' -Raw
foreach ($s in $states) {
    if ($content -match ('id:\s*"' + $s + '"[\s\S]*?heroImage:\s*"([^"]+)"')) {
        Write-Output "$s hero: $($matches[1])"
    }
}
