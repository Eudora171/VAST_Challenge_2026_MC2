param(
    [Parameter(Mandatory = $true)]
    [string]$DumpFile,

    [string]$ServerHost = "127.0.0.1",
    [int]$ServerPort = 5432,
    [string]$ServerDb = "vast_mc2",
    [string]$ServerUser = "postgres",
    [string]$ReadOnlyUser = "mc2_reader",
    [string]$ReadOnlyPassword = "",
    [switch]$CreateReadOnlyUser
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $DumpFile)) {
    throw "Dump 文件不存在: $DumpFile"
}

if (-not (Get-Command pg_restore -ErrorAction SilentlyContinue)) {
    throw "pg_restore 未安装或不在 PATH 中。请在装有 PostgreSQL client 的机器上执行。"
}

if (-not (Get-Command psql -ErrorAction SilentlyContinue)) {
    throw "psql 未安装或不在 PATH 中。请在装有 PostgreSQL client 的机器上执行。"
}

Write-Host "准备导入到 $ServerHost`:$ServerPort/$ServerDb ..."
& pg_restore `
    --clean `
    --if-exists `
    --no-owner `
    --no-privileges `
    --host $ServerHost `
    --port $ServerPort `
    --username $ServerUser `
    --dbname $ServerDb `
    $DumpFile

if ($CreateReadOnlyUser) {
    if (-not $ReadOnlyPassword) {
        throw "启用 -CreateReadOnlyUser 时必须提供 -ReadOnlyPassword"
    }

    $escapedPassword = $ReadOnlyPassword.Replace("'", "''")
    $grantSql = @"
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = '$ReadOnlyUser') THEN
        EXECUTE 'CREATE ROLE $ReadOnlyUser LOGIN PASSWORD ''$escapedPassword''';
    ELSE
        EXECUTE 'ALTER ROLE $ReadOnlyUser WITH LOGIN PASSWORD ''$escapedPassword''';
    END IF;
END
$$;

GRANT CONNECT ON DATABASE $ServerDb TO $ReadOnlyUser;
GRANT USAGE ON SCHEMA public TO $ReadOnlyUser;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO $ReadOnlyUser;
GRANT SELECT ON ALL SEQUENCES IN SCHEMA public TO $ReadOnlyUser;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO $ReadOnlyUser;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON SEQUENCES TO $ReadOnlyUser;
"@

    Write-Host "创建/更新只读账号 $ReadOnlyUser ..."
    $grantSql | & psql `
        --host $ServerHost `
        --port $ServerPort `
        --username $ServerUser `
        --dbname $ServerDb
}

Write-Host "导入完成。"
