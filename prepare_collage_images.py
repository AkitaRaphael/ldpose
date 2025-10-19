#!/usr/bin/env python3
"""
照片拼贴准备工具
此脚本帮助你准备Hero区域的拼贴照片

功能：
1. 批量重命名图片
2. 调整图片大小以优化加载速度
3. 生成图片路径列表
"""

import os
from pathlib import Path
from PIL import Image

def resize_images(input_dir, output_dir, target_size=(400, 300)):
    """
    批量调整图片大小
    
    参数:
        input_dir: 输入目录路径
        output_dir: 输出目录路径
        target_size: 目标尺寸 (宽, 高)
    """
    input_path = Path(input_dir)
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)
    
    image_extensions = {'.jpg', '.jpeg', '.png', '.gif', '.webp'}
    image_files = [f for f in input_path.iterdir() 
                   if f.suffix.lower() in image_extensions]
    
    print(f"找到 {len(image_files)} 张图片")
    
    for idx, img_file in enumerate(image_files, 1):
        try:
            with Image.open(img_file) as img:
                # 保持宽高比调整大小
                img.thumbnail(target_size, Image.Resampling.LANCZOS)
                
                # 如果是PNG且需要转换为JPG
                if img.mode in ('RGBA', 'LA', 'P'):
                    # 创建白色背景
                    background = Image.new('RGB', img.size, (255, 255, 255))
                    if img.mode == 'P':
                        img = img.convert('RGBA')
                    background.paste(img, mask=img.split()[-1] if img.mode == 'RGBA' else None)
                    img = background
                
                # 保存优化后的图片
                output_file = output_path / f"sample{idx}.jpg"
                img.save(output_file, 'JPEG', quality=85, optimize=True)
                print(f"处理完成: {output_file.name}")
                
        except Exception as e:
            print(f"处理 {img_file.name} 时出错: {e}")
    
    print(f"\n所有图片已保存到: {output_path}")

def generate_image_list(image_dir, output_file='image_list.txt'):
    """
    生成图片路径列表
    
    参数:
        image_dir: 图片目录
        output_file: 输出文件名
    """
    image_path = Path(image_dir)
    image_extensions = {'.jpg', '.jpeg', '.png', '.gif', '.webp'}
    
    image_files = sorted([f for f in image_path.iterdir() 
                         if f.suffix.lower() in image_extensions])
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("// 将以下内容复制到 collage-config.js 的 images 数组中:\n\n")
        for img in image_files:
            relative_path = f"images/dataset/{img.name}"
            f.write(f"        '{relative_path}',\n")
    
    print(f"\n图片路径列表已生成: {output_file}")
    print(f"共 {len(image_files)} 张图片")

def create_sample_placeholder(output_dir, count=24, size=(400, 300)):
    """
    创建示例占位图片（用于测试）
    
    参数:
        output_dir: 输出目录
        count: 生成图片数量
        size: 图片尺寸
    """
    output_path = Path(output_dir)
    output_path.mkdir(parents=True, exist_ok=True)
    
    colors = [
        (102, 126, 234), (118, 75, 162), (231, 76, 60),
        (46, 204, 113), (52, 152, 219), (155, 89, 182),
        (241, 196, 15), (230, 126, 34), (149, 165, 166)
    ]
    
    for i in range(count):
        img = Image.new('RGB', size, colors[i % len(colors)])
        output_file = output_path / f"sample{i+1}.jpg"
        img.save(output_file, 'JPEG', quality=85)
    
    print(f"已创建 {count} 张占位图片到: {output_path}")

def main():
    """主函数"""
    print("=" * 60)
    print("Hero区域照片拼贴准备工具")
    print("=" * 60)
    print("\n请选择操作:")
    print("1. 批量调整现有图片大小")
    print("2. 生成图片路径列表")
    print("3. 创建示例占位图片（用于测试）")
    print("4. 全部执行")
    
    choice = input("\n请输入选项 (1-4): ").strip()
    
    if choice == '1' or choice == '4':
        input_dir = input("请输入原始图片目录路径: ").strip()
        output_dir = input("请输入输出目录路径 (默认: images/dataset): ").strip() or "images/dataset"
        resize_images(input_dir, output_dir)
    
    if choice == '2' or choice == '4':
        image_dir = input("请输入图片目录路径 (默认: images/dataset): ").strip() or "images/dataset"
        generate_image_list(image_dir)
    
    if choice == '3':
        output_dir = input("请输入输出目录路径 (默认: images/dataset): ").strip() or "images/dataset"
        count = input("请输入要生成的图片数量 (默认: 24): ").strip()
        count = int(count) if count.isdigit() else 24
        create_sample_placeholder(output_dir, count)
        generate_image_list(output_dir)
    
    print("\n✓ 完成!")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n操作已取消")
    except Exception as e:
        print(f"\n错误: {e}")
