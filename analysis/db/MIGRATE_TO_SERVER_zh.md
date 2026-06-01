# PostgreSQL 迁移到服务器

这套仓库已经自带本地 PostgreSQL 配置：

- 容器名：`vast_mc2_postgres`
- 数据库：`vast_mc2`
- 用户：`vast`
- 端口：`5432`

对应配置见 [docker-compose.yml](/D:/Desktop/VAST_Challenge_2026_MC2_ALL/analysis/db/docker-compose.yml:1)。

## 推荐做法

最稳妥的方式不是“直接把本地库暴露给队友”，而是：

1. 从本地导出 dump
2. 上传到服务器
3. 在服务器导入
4. 给队友一个只读账号

这样更安全，也不会因为你关机、断网、切网络导致队友看不到数据。

## 1. 本地导出

在项目根目录执行：

```powershell
powershell -ExecutionPolicy Bypass -File .\analysis\db\export_pg_dump.ps1
```

导出文件会放到：

`analysis\db\backups\`

## 2. 上传 dump 到服务器

示例：

```powershell
scp .\analysis\db\backups\vast_mc2_20260528_150000.dump user@your-server:/tmp/
```

如果服务器是 Windows，也可以直接用远程桌面、SFTP、网盘或其他文件传输方式。

## 3. 在服务器创建空数据库

先在服务器上准备 PostgreSQL，并创建目标数据库，例如：

```sql
CREATE DATABASE vast_mc2;
```

## 4. 导入到服务器

在装有 PostgreSQL client 的机器上执行：

```powershell
powershell -ExecutionPolicy Bypass -File .\analysis\db\import_pg_dump.ps1 `
  -DumpFile .\analysis\db\backups\vast_mc2_20260528_150000.dump `
  -ServerHost your-server `
  -ServerPort 5432 `
  -ServerDb vast_mc2 `
  -ServerUser postgres
```

如果要顺手创建只读账号给队友：

```powershell
powershell -ExecutionPolicy Bypass -File .\analysis\db\import_pg_dump.ps1 `
  -DumpFile .\analysis\db\backups\vast_mc2_20260528_150000.dump `
  -ServerHost your-server `
  -ServerPort 5432 `
  -ServerDb vast_mc2 `
  -ServerUser postgres `
  -CreateReadOnlyUser `
  -ReadOnlyUser mc2_reader `
  -ReadOnlyPassword "your-strong-password"
```

## 5. 给队友的连接信息

导入后，你发给队友这些就够了：

- Host：你的服务器公网 IP 或域名
- Port：`5432`
- Database：`vast_mc2`
- Username：`mc2_reader`
- Password：你设置的密码

## 6. 服务器必须额外确认的两件事

### 开放端口

服务器安全组 / 防火墙要放行 `5432`，最好只允许你们团队固定 IP 访问。

### PostgreSQL 监听外网

服务器上的 PostgreSQL 一般还要检查：

- `postgresql.conf` 里的 `listen_addresses`
- `pg_hba.conf` 里的客户端访问规则

常见思路是允许你队友的 IP 段通过密码认证访问。

## 更推荐的团队展示方式

如果你队友主要是“看数据”而不是写 SQL，我更建议：

- 方案 A：给他们只读 PostgreSQL 账号
- 方案 B：服务器上再挂一个 pgAdmin / Metabase / Superset

这样体验会比直接让大家连生产库更稳。

## 一句话结论

对你这个仓库，最合适的路径就是：

`本地 Docker PostgreSQL -> pg_dump 导出 -> 服务器 pg_restore 导入 -> 给队友只读账号`
