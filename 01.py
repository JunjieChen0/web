import os

# 所有的文件夹名字
names = [
    "钱新仪", "江承凌", "孙旺", "王瀚优", "肖佑予", "詹新瑞", "陈剑飞", "张歌舒",
    "汪航宇", "马鑫", "殷煦旸", "吴昊俣", "周锦鸿", "钱希源", "周轩", "钱鑫宇",
    "缪言", "李徐政浩", "刘俊哲", "鸦瑞琪", "潘思语", "王旭", "丁乐", "方嘉怡",
    "陈俊杰", "曾语轩", "周璐", "华倘武", "黄宬博", "李欣阳", "周姝", "吕林瀚",
    "王博", "张驰", "杨乐妍", "傅致远", "陈高宇", "王添奕", "李佳媛", "潘垒",
    "卞梓瑜", "常为钰", "吴书中", "陆宇翔", "孙子豪", "俞玥"
]

# 可选：设置文件夹所在的基础路径
base_path = "学生文件夹"
os.makedirs(base_path, exist_ok=True)

for name in names:
    folder_path = os.path.join(base_path, name)
    os.makedirs(folder_path, exist_ok=True)

    # 创建以名字命名的 txt 文件
    file_path = os.path.join(folder_path, f"{name}.txt")
    with open(file_path, "w", encoding="utf-8") as f:
        pass
    print(f"已创建文件夹和文件: {file_path}")
