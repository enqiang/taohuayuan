# 《桃花源探险记》图片资产说明

本目录已经包含游戏运行所需图片资产。运行时代码优先引用轻量 `.webp`，同名 `.png` 保留为高质量生成源图；`source/` 中保留绿幕源图和物体图标表，方便后续重新抠图或再压缩。

## 背景，运行时使用 `.webp`

- `bg_stream.webp`
- `bg_peach_forest.webp`
- `bg_cave_mouth.webp`
- `bg_taoyuan_panorama.webp`
- `bg_village_courtyard.webp`
- `bg_elder_house.webp`
- `bg_secret_gate.webp`
- `bg_return_marks.webp`
- `bg_magistrate_search.webp`
- `bg_liu_ziji.webp`

## 人物立绘，运行时使用 `.webp`

- `char_fisherman.webp`
- `char_aheng.webp`
- `char_elder.webp`
- `char_child.webp`
- `char_official.webp`
- `char_tao_shadow.webp`

## 热点物体图标

- `item_boat.webp`
- `item_water_ripple.webp`
- `item_fallen_petals.webp`
- `item_peach_branch.webp`
- `item_cave_light.webp`
- `item_bamboo_lamp.webp`
- `item_field.webp`
- `item_pond.webp`
- `item_wine_table.webp`
- `item_child_toy.webp`
- `item_old_scroll.webp`
- `item_timeline_tokens.webp`
- `item_stone_gate.webp`
- `item_promise_branch.webp`
- `item_tree_mark.webp`
- `item_old_boat.webp`
- `item_lost_mark.webp`
- `item_official_case.webp`
- `item_unfinished_map.webp`
- `item_peach_reflection.webp`

## UI 纹理

- `ui_paper_texture.webp`
- `ui_bamboo_panel.webp`

重新压缩运行时资源：

```bash
/Users/qinenqiang/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 scripts/optimize_assets.py
```
