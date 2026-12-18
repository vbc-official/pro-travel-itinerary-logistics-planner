<#
.SYNOPSIS
PowerShell runner for standalone skill repository pro-travel-itinerary-logistics-planner.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pro-travel-itinerary-logistics-planner'
)

$ErrorActionPreference = 'Stop'
$SkillId = '498'
$SkillSlug = 'pro-travel-itinerary-logistics-planner'
$RepoUrl = 'https://github.com/vbc-official/pro-travel-itinerary-logistics-planner.git'

$RequiredInputs = @(
    @{ Field = 'Trip Type, Dates & Destinations'; Detail = 'Business vs. leisure, cities/venues, arrival/departure windows, and group size.' },
    @{ Field = 'Booked or Target Constraints'; Detail = 'Fixed meeting times, flight/hotel preferences, budget tier, and mobility/dietary needs.' },
    @{ Field = 'Climate & Dress Code'; Detail = 'Expected weather and required outfits (keynote, client dinners, outdoor hiking).' },
    @{ Field = 'Connectivity & Tech Needs'; Detail = 'Remote work requirements, eSIM/roaming setup, power adapters, and backup gear.' }
)
$Checklist = @(
    'Single-page Master Chronological Itinerary (offline-friendly format).',
    'Neighborhood-clustered daily plan with transit buffers.',
    'Modular packing & tech/documents checklist.',
    '48-hour pre-departure & jet-lag mitigation checklist.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Planning Friction-Free Business and Personal Travel Itineraries'
            Category = 'Career, Productivity & Creator'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
