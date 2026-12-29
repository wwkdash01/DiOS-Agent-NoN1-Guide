# 下载成果

**GET** `/api/os/runtime/runs/{run_id}/artifacts/{artifact_id}/download`

任务完成后，通过 `result.artifacts` 获取当前主体能读取的结果文件。下载时会重新核验任务读取权限和成果读取权限。

## 请求示例

使用[查询任务](get.md)返回的 `TASK`，确认任务已完成，且 `result.artifacts` 中有可下载的文件。本例使用第一个成果。请在空目录中运行，结果保存在 `result.json`。先核对文件地址属于预期的 DiOS 服务，再携带访问令牌。

**Bash · 下载原始成果**

```bash
(
  set -e
  test ! -e result.json || { echo 'result.json 已存在' >&2; exit 1; }
  FILE_URL=$(printf '%s\n' "$TASK" |
    jq -er '.result.artifacts[0].parts[0].file.uri')
  case "$FILE_URL" in
    "$DIOS_BASE_URL"/api/os/runtime/runs/*) ;;
    *) echo '请核对成果下载地址' >&2; exit 1 ;;
  esac
  curl -fsS -H "Authorization: Bearer $DIOS_TOKEN" \
    "$FILE_URL" --output result.json
)
```

| 参数 | 位置 | 含义 |
|---|---|---|
| `run_id` | 路径 | 原任务的运行标识。 |
| `artifact_id` | 路径 | 选中成果的 `artifactId`。优先使用服务返回的完整 URI。 |
| `format` | 查询参数 | 可选。默认 `raw`，返回原始字节。`markdown` 用于提取结果中的 Markdown 文本。 |

## 格式与校验

| 成果字段 | 类型 | 说明 |
|---|---|---|
| `artifactId` | string | 成果唯一标识。 |
| `name` | string | 成果名称。 |
| `parts[].file.uri` | string | 需要重新认证的文件下载地址。 |
| `parts[].file.mimeType` | string | 文件内容类型。本例为 `application/json`。 |
| `metadata.dios.size` | integer | 原始文件的字节数。 |
| `metadata.dios.sha256` | string | 原始文件的 SHA-256 摘要。 |
| `metadata.dios.attemptId` | string | 产出该文件的执行尝试标识。 |

默认下载返回 `application/octet-stream`，响应体是文件本身。下例展示同一笔已完成任务返回的响应头与文件内容。

**HTTP 200 · 原始文件**

```http
HTTP/1.1 200 OK
Content-Type: application/octet-stream
Content-Length: 56
Cache-Control: no-store
Content-Disposition: attachment; filename="artifact-723d628b-4daa-4c6c-bc29-3bc56e29d740.bin"

{"evidence":["fixture:source"],"summary":"合成结果"}
```

下载后按原始字节核对长度和摘要，再解析文件。不要先重新排版 JSON，否则字节数和摘要可能发生变化。

**Bash · 校验原始文件**

```bash
printf '%s\n' "$TASK" | jq -er '.result.artifacts[0].metadata.dios' |
python3 -c '
import hashlib, json, pathlib, sys
expected = json.load(sys.stdin)
data = pathlib.Path("result.json").read_bytes()
if len(data) != expected["size"] or hashlib.sha256(data).hexdigest() != expected["sha256"]:
    sys.exit("文件校验失败")
print("文件校验通过")'
```

仅当结果文件中存在字符串字段 `markdown` 时才能使用 `format=markdown`。没有该字段会返回 `409 MARKDOWN_NOT_AVAILABLE`。文件大于 256 KiB 或无法按 UTF-8 解码时，预览返回 `413`。原始文件的摘要不适用于提取后的文本。

没有可用下载地址时，先核对执行状态和 `artifact.read` 权限。下载地址失效或不可见时可能返回 `404`，请重新查询原任务。
