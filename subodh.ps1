# Backfill git commits for all empty days (Jan 1 - July 24, 2026)
$startDate = [datetime]"2026-07-28"
$endDate = [datetime]"2026-12-24"

$commitMessages = @(
    "feat: Add new feature",
    "fix: Resolve bug in authentication",
    "refactor: Improve code structure",
    "docs: Update documentation",
    "test: Add unit tests",
    "style: Format code",
    "perf: Optimize database queries",
    "chore: Update dependencies",
    "feat: Implement API endpoint",
    "fix: Resolve UI layout issues",
    "refactor: Simplify controller logic",
    "docs: Update README",
    "test: Add integration tests",
    "feat: Add user validation",
    "fix: Fix null pointer exception",
    "refactor: Extract utility functions",
    "docs: Add API documentation",
    "test: Add E2E tests",
    "chore: Update npm packages",
    "feat: Add dark mode support",
    "fix: Resolve performance issue",
    "refactor: Improve error handling",
    "docs: Update installation guide",
    "test: Add regression tests",
    "feat: Add notification system",
    "fix: Fix memory leak",
    "refactor: Optimize algorithm",
    "docs: Update deployment guide",
    "test: Add security tests",
    "feat: Add caching layer",
    "fix: Resolve timing issue",
    "refactor: Improve readability",
    "docs: Update troubleshooting guide",
    "test: Add load tests",
    "feat: Add search functionality",
    "fix: Fix encoding issue",
    "refactor: Reduce complexity",
    "docs: Update configuration guide",
    "test: Add smoke tests",
    "feat: Add analytics tracking",
    "fix: Fix compatibility issue",
    "refactor: Improve maintainability",
    "docs: Update user guide",
    "test: Add accessibility tests"
)

$current = $startDate
$totalCommits = 0
$daysProcessed = 0

Write-Host "Starting backfill from $($startDate.ToString('yyyy-MM-dd')) to $($endDate.ToString('yyyy-MM-dd'))" -ForegroundColor Cyan

while ($current -le $endDate) {
    $commitCount = Get-Random -Minimum 2 -Maximum 11
    
    for ($i = 0; $i -lt $commitCount; $i++) {
        $randomHour = Get-Random -Minimum 0 -Maximum 24
        $randomMinute = Get-Random -Minimum 0 -Maximum 60
        $randomSecond = Get-Random -Minimum 0 -Maximum 60
        
        $commitDateTime = $current.AddHours($randomHour).AddMinutes($randomMinute).AddSeconds($randomSecond)
        $dateString = $commitDateTime.ToString("ddd MMM dd HH:mm:ss yyyy +0000")
        
        $message = $commitMessages | Get-Random
        
        & git commit --allow-empty --date "$dateString" -m "$message" | Out-Null
        
        $totalCommits++
        
        if ($totalCommits % 50 -eq 0) {
            Write-Host "Created $totalCommits commits..." -ForegroundColor Green
        }
    }
    
    $daysProcessed++
    $current = $current.AddDays(1)
}

Write-Host "====== BACKFILL COMPLETE ======" -ForegroundColor Green
Write-Host "Total commits: $totalCommits" -ForegroundColor Yellow
Write-Host "Days processed: $daysProcessed" -ForegroundColor Yellow
Write-Host "Average per day: $([math]::Round($totalCommits / $daysProcessed, 2))" -ForegroundColor Yellow
Write-Host "Next: Run git push origin new_Updates -f" -ForegroundColor Cyan
