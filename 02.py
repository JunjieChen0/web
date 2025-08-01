import os

# 路径设置（根据你创建文件的目录）
base_path = "D:\Search\search\学生文件夹"

# 获取所有子文件夹
for folder_name in os.listdir(base_path):
    folder_path = os.path.join(base_path, folder_name)
    txt_file = os.path.join(folder_path, f"{folder_name}.txt")

    if os.path.isdir(folder_path) and os.path.isfile(txt_file):
        with open(txt_file, "r+", encoding="utf-8") as f:
            content = f.read().strip()
            if not content:
                f.write("没有记录不是无花可拾，珍贵的回忆里一定有你的身影...\n")
                print(f"已写入默认内容到文件：{txt_file}")
            else:
                print(f"文件已有内容：{txt_file}")
