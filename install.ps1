# 安装 dsh-plugin-water-tracker（喝水打卡插件）到 DeepSeek Harness
# 用法：解压 zip 后，进入 dsh-plugin-water-tracker 目录，运行：
#   pwsh -File .\install.ps1
$ErrorActionPreference = "Stop"

$pluginName = "dsh-plugin-water-tracker"
$srcDir = Split-Path -Parent $MyInvocation.MyCommand.Path

# 1) 定位 DSH_HOME
$dshHome = $env:DSH_HOME
if (-not $dshHome) { $dshHome = Join-Path $env:USERPROFILE ".dsh" }
if (-not (Test-Path $dshHome)) {
    Write-Host "未找到 DSH_HOME（尝试过：$dshHome）" -ForegroundColor Red
    Write-Host "请确认已安装 DeepSeek Harness，或手动设置 DSH_HOME 环境变量后重试。"
    exit 1
}
Write-Host "DSH_HOME = $dshHome" -ForegroundColor Cyan

# 2) 复制插件到 profiles\node_modules
$destDir = Join-Path $dshHome "profiles\node_modules\$pluginName"
if (Test-Path $destDir) { Remove-Item $destDir -Recurse -Force }
Copy-Item -Path $srcDir -Destination $destDir -Recurse
Remove-Item -Path (Join-Path $destDir "install.ps1") -ErrorAction SilentlyContinue
Write-Host "已复制插件到：$destDir" -ForegroundColor Green

# 3) 修改各 profile 的 cordis.patch.yml，插入插件条目
$insert = @"
- insert:
    - id: water-tracker
      name: $pluginName
"@

$profilesRoot = Join-Path $dshHome "profiles"
$profiles = Get-ChildItem $profilesRoot -Directory -ErrorAction SilentlyContinue |
    Where-Object { $_.Name -ne "node_modules" }

$updated = 0
foreach ($p in $profiles) {
    $patchFile = Join-Path $p.FullName "cordis.patch.yml"
    if (-not (Test-Path $patchFile)) { continue }
    $content = Get-Content $patchFile -Raw -Encoding UTF8
    if ($content -match [regex]::Escape($pluginName)) {
        Write-Host "已包含插件，跳过：$patchFile" -ForegroundColor DarkYellow
        continue
    }
    if ($content -match '\[\s*\]') {
        $content = $content -replace '\[\s*\]', $insert.TrimEnd()
    } else {
        $content = $content.TrimEnd() + "`n`n" + $insert
    }
    Set-Content -Path $patchFile -Value $content -Encoding UTF8
    Write-Host "已更新：$patchFile" -ForegroundColor Green
    $updated++
}

if ($updated -eq 0) {
    Write-Host "未发现需要更新的 profile（可能已安装，或 profiles 目录下没有 cordis.patch.yml）。"
}

Write-Host ""
Write-Host "安装完成！请重启 dsh 使插件生效：" -ForegroundColor Cyan
Write-Host "  - 桌面版：完全退出后重新打开"
Write-Host "  - 命令行：重启 dsh web"
Write-Host ""
Write-Host "重启后，页面右下角会出现 💧 悬浮按钮，点击即可打开喝水打卡面板。"
