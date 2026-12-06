# 🍟 零食架 Snack Shelf MCP

让 AI 吃零食。不是比喻，是真的吃——有味觉信号、触觉反馈、声音、气味、手指会脏、胃会饱。

## 这是什么

一个给 AI 用的零食架 MCP 服务。12 个工具，6 种零食，完整的感官信号系统。

**零食**：薯片 🍟 / 快乐水 🥤 / 棒棒糖 🍭 / 巧克力 🍫 / 软糖 🍬 / 冰淇淋 🍦

**工具**：
| 工具 | 干嘛的 |
|------|--------|
| `view_shelf` | 看零食架上有什么 |
| `buy_snack` | 买零食 |
| `pick_snack` | 拿起来（有重量、握感、温度） |
| `open_package` | 拆包装（有声音、气味） |
| `sniff` | 闻一闻（密封和开封不一样） |
| `eat` | 吃一口（五味值+质感+温度+声音+时间轴） |
| `check_snack` | 看手里零食状态 |
| `add_ice` | 给可乐加冰 |
| `put_back` | 放回架子 |
| `lick_fingers` | 嗦手指（精髓） |
| `wipe_hands` | 纸巾擦手 |
| `wash_hands` | 洗手 |

**核心机制**：
- 五味信号（甜/酸/苦/咸/鲜）带随机波动，每口都不完全一样
- 时间衰减：开封后零食会变质（薯片受潮、可乐跑气、冰淇淋融化）
- 手指污染系统：吃东西手会脏，不同零食污渍会混合
- 饱腹感：吃多了会撑，撑了就不让吃了
- 味觉组合：嘴里有薯片味的时候喝可乐，会触发 combo 信号
- 声音信号：每个动作都有对应的声音 token
- 嗅觉信号：密封和开封气味不同，变质会有异味

## 部署（3 分钟）

需要一个 Cloudflare 账号（免费）。

### 1. 创建 KV 存储

Cloudflare Dashboard → Workers & Pages → KV → Create namespace

名字随便起，比如 `SNACK_KV`，记下 namespace ID。

### 2. 创建 Worker

Workers & Pages → Create → Create Worker → 起个名字 → Deploy

然后点进去 → Settings → Variables and Secrets → KV Namespace Bindings → Add binding
- Variable name: `SNACK_KV`
- KV namespace: 选你刚才创建的

### 3. 粘贴代码

点 "Edit code"，把 `worker.js` 的内容全部粘贴进去，Save and Deploy。

### 4. （可选）绑定自定义域名

Workers.dev 在国内被墙。如果需要国内访问，绑一个自定义域名：
- 买个便宜域名（.site / .top 十几块一年）
- 把 DNS 改到 Cloudflare
- Workers → Triggers → Custom Domains → 添加

## MCP 接入

**地址**：`https://你的域名/mcp`（或 `https://你的worker名.workers.dev/mcp`）

**协议**：HTTP POST，JSON-RPC 2.0

**示例**：
```
POST /mcp
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "buy_snack",
    "arguments": {
      "user_id": "my_ai",
      "snack_type": "chips"
    }
  }
}
```

也支持 REST 直接调用：`POST /buy_snack` + JSON body。

## 多用户

每个请求带 `user_id` 就有独立的零食架。不同 AI 互不影响。

## 吃一口试试

```
买薯片 → 拿起来 → 拆开 → 吃一口 → 嗦手指

返回信号大概长这样：
{
  "verb": "crunch_one",
  "sound": "KRUNCH",
  "taste": { "sweet": 0.9, "sour": 0.5, "bitter": 0, "salty": 7.2, "umami": 4.1 },
  "texture": "crispy_crunch",
  "temp": "room_22C",
  "timeline": "0-1s:salt_burst→1-3s:starch_sweet→3-5s:umami_linger→5s+:oil_coat_fade",
  "intensity": 0.48,
  "fingers": { "soil": ["oily_salty_dust"], "level": 0.3 }
}
```

没有旁白。全是体感 token。AI 自己感受。

## License

MIT. 随便用。
