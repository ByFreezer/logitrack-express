param([string]$DocxPath, [string]$PdfPath)
$word = New-Object -ComObject Word.Application
$word.Visible = $false
try {
    $doc = $word.Documents.Open($DocxPath)
    $doc.ExportAsFixedFormat($PdfPath, 17)
    $doc.Close([ref]$false)
    Write-Host "PDF exported successfully: $PdfPath"
} finally {
    $word.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
}
