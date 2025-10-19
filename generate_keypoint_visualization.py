#!/usr/bin/env python3
"""
25-Keypoint Schema Visualization Generator
生成25关键点标注方案的可视化示意图
"""

import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import Circle, FancyBboxPatch
import numpy as np

# 定义25个关键点
KEYPOINTS = {
    # 标准人体关键点 (17个)
    'standard': {
        'Nose': (0.5, 0.9),
        'Left Eye': (0.45, 0.92),
        'Right Eye': (0.55, 0.92),
        'Left Ear': (0.42, 0.90),
        'Right Ear': (0.58, 0.90),
        'Left Shoulder': (0.4, 0.75),
        'Right Shoulder': (0.6, 0.75),
        'Left Elbow': (0.35, 0.55),
        'Right Elbow': (0.65, 0.55),
        'Left Wrist': (0.3, 0.35),
        'Right Wrist': (0.7, 0.35),
        'Left Hip': (0.42, 0.5),
        'Right Hip': (0.58, 0.5),
        'Left Knee': (0.4, 0.25),
        'Right Knee': (0.6, 0.25),
        'Left Ankle': (0.38, 0.05),
        'Right Ankle': (0.62, 0.05),
    },
    # 残肢端点 (8个)
    'residual': {
        'Left Upper Arm Endpoint': (0.37, 0.65),
        'Right Upper Arm Endpoint': (0.63, 0.65),
        'Left Forearm Endpoint': (0.32, 0.45),
        'Right Forearm Endpoint': (0.68, 0.45),
        'Left Thigh Endpoint': (0.41, 0.37),
        'Right Thigh Endpoint': (0.59, 0.37),
        'Left Shin Endpoint': (0.39, 0.15),
        'Right Shin Endpoint': (0.61, 0.15),
    }
}

# 骨架连接
SKELETON = [
    # 头部
    ('Nose', 'Left Eye'), ('Nose', 'Right Eye'),
    ('Left Eye', 'Left Ear'), ('Right Eye', 'Right Ear'),
    # 躯干
    ('Left Shoulder', 'Right Shoulder'),
    ('Left Shoulder', 'Left Hip'), ('Right Shoulder', 'Right Hip'),
    ('Left Hip', 'Right Hip'),
    # 左臂
    ('Left Shoulder', 'Left Elbow'), ('Left Elbow', 'Left Wrist'),
    # 右臂
    ('Right Shoulder', 'Right Elbow'), ('Right Elbow', 'Right Wrist'),
    # 左腿
    ('Left Hip', 'Left Knee'), ('Left Knee', 'Left Ankle'),
    # 右腿
    ('Right Hip', 'Right Knee'), ('Right Knee', 'Right Ankle'),
]

def create_keypoint_schema_visualization(output_file='keypoint_schema_25.png'):
    """创建25关键点方案的可视化图"""
    
    fig, axes = plt.subplots(1, 3, figsize=(20, 8))
    fig.suptitle('LDPose: 25-Keypoint Annotation Schema for Limb-Deficient Pose Estimation', 
                 fontsize=18, fontweight='bold', y=0.98)
    
    scenarios = [
        {
            'title': 'Complete Body\n(17 Standard Keypoints)',
            'show_standard': True,
            'show_residual': False,
            'highlight': None
        },
        {
            'title': 'Upper Limb Deficiency\n(Standard + Residual Endpoints)',
            'show_standard': True,
            'show_residual': True,
            'highlight': ['Right Forearm Endpoint']
        },
        {
            'title': 'Lower Limb Deficiency\n(Standard + Residual Endpoints)',
            'show_standard': True,
            'show_residual': True,
            'highlight': ['Left Shin Endpoint']
        }
    ]
    
    for idx, (ax, scenario) in enumerate(zip(axes, scenarios)):
        ax.set_xlim(0, 1)
        ax.set_ylim(0, 1)
        ax.set_aspect('equal')
        ax.axis('off')
        ax.set_title(scenario['title'], fontsize=14, fontweight='bold', pad=20)
        
        # 绘制骨架连接
        for joint1, joint2 in SKELETON:
            if joint1 in KEYPOINTS['standard'] and joint2 in KEYPOINTS['standard']:
                x1, y1 = KEYPOINTS['standard'][joint1]
                x2, y2 = KEYPOINTS['standard'][joint2]
                
                # 如果是缺失肢体的场景，某些连接不画
                skip = False
                if scenario['highlight']:
                    if 'Forearm Endpoint' in scenario['highlight'][0]:
                        if 'Right Elbow' in [joint1, joint2] or 'Right Wrist' in [joint1, joint2]:
                            skip = True
                    if 'Shin Endpoint' in scenario['highlight'][0]:
                        if 'Left Knee' in [joint1, joint2] or 'Left Ankle' in [joint1, joint2]:
                            skip = True
                
                if not skip:
                    ax.plot([x1, x2], [y1, y2], 'b-', linewidth=2, alpha=0.6)
        
        # 绘制标准关键点
        if scenario['show_standard']:
            for name, (x, y) in KEYPOINTS['standard'].items():
                # 根据场景隐藏某些关键点
                skip = False
                if scenario['highlight']:
                    if 'Forearm Endpoint' in scenario['highlight'][0] and name == 'Right Wrist':
                        skip = True
                    if 'Shin Endpoint' in scenario['highlight'][0] and name == 'Left Ankle':
                        skip = True
                
                if not skip:
                    circle = Circle((x, y), 0.015, color='#2ecc71', zorder=3)
                    ax.add_patch(circle)
                    if idx == 0:  # 只在第一个图上显示标签
                        ax.text(x, y - 0.05, name.split()[-1], 
                               fontsize=7, ha='center', va='top')
        
        # 绘制残肢端点
        if scenario['show_residual'] and scenario['highlight']:
            for name in scenario['highlight']:
                if name in KEYPOINTS['residual']:
                    x, y = KEYPOINTS['residual'][name]
                    # 绘制残肢端点连接
                    if 'Upper Arm' in name:
                        side = 'Left' if 'Left' in name else 'Right'
                        shoulder = f'{side} Shoulder'
                        x1, y1 = KEYPOINTS['standard'][shoulder]
                        ax.plot([x1, x], [y1, y], 'r--', linewidth=2, alpha=0.6)
                    elif 'Forearm' in name:
                        side = 'Left' if 'Left' in name else 'Right'
                        elbow = f'{side} Elbow'
                        x1, y1 = KEYPOINTS['standard'][elbow]
                        ax.plot([x1, x], [y1, y], 'r--', linewidth=2, alpha=0.6)
                    elif 'Thigh' in name:
                        side = 'Left' if 'Left' in name else 'Right'
                        hip = f'{side} Hip'
                        x1, y1 = KEYPOINTS['standard'][hip]
                        ax.plot([x1, x], [y1, y], 'r--', linewidth=2, alpha=0.6)
                    elif 'Shin' in name:
                        side = 'Left' if 'Left' in name else 'Right'
                        knee = f'{side} Knee'
                        x1, y1 = KEYPOINTS['standard'][knee]
                        ax.plot([x1, x], [y1, y], 'r--', linewidth=2, alpha=0.6)
                    
                    # 绘制端点
                    circle = Circle((x, y), 0.02, color='#e74c3c', zorder=3)
                    ax.add_patch(circle)
                    ax.text(x, y + 0.05, 'Residual\nEndpoint', 
                           fontsize=8, ha='center', va='bottom', 
                           bbox=dict(boxstyle='round', facecolor='#e74c3c', alpha=0.3))
    
    # 添加图例
    legend_elements = [
        plt.Line2D([0], [0], marker='o', color='w', markerfacecolor='#2ecc71', 
                   markersize=12, label='Standard Body Keypoint (17)'),
        plt.Line2D([0], [0], marker='o', color='w', markerfacecolor='#e74c3c', 
                   markersize=12, label='Residual Limb Endpoint (8)'),
        plt.Line2D([0], [0], color='b', linewidth=2, label='Skeleton Connection'),
        plt.Line2D([0], [0], color='r', linewidth=2, linestyle='--', 
                   label='Residual Limb Connection')
    ]
    
    fig.legend(handles=legend_elements, loc='lower center', ncol=4, 
              fontsize=12, frameon=True, fancybox=True, shadow=True,
              bbox_to_anchor=(0.5, -0.02))
    
    # 添加说明文本
    fig.text(0.5, 0.02, 
             'Total: 25 Keypoints | Standard Pose: 17 | Residual Limb Endpoints: 8',
             ha='center', fontsize=11, style='italic',
             bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.3))
    
    plt.tight_layout(rect=[0, 0.05, 1, 0.96])
    plt.savefig(output_file, dpi=300, bbox_inches='tight', facecolor='white')
    print(f"✅ Keypoint schema visualization saved to: {output_file}")
    plt.close()

def create_simple_placeholder(output_file='keypoint_schema_25_placeholder.png'):
    """创建简单的占位符图片"""
    fig, ax = plt.subplots(figsize=(12, 8))
    
    # 添加占位文本
    ax.text(0.5, 0.6, '25-Keypoint Schema', 
           fontsize=32, ha='center', va='center', fontweight='bold')
    ax.text(0.5, 0.45, 'Demonstration Image', 
           fontsize=24, ha='center', va='center')
    ax.text(0.5, 0.3, '17 Standard Keypoints + 8 Residual Limb Endpoints', 
           fontsize=14, ha='center', va='center', style='italic')
    ax.text(0.5, 0.15, 'Please replace with actual annotation visualization', 
           fontsize=12, ha='center', va='center', color='gray')
    
    # 添加边框
    rect = FancyBboxPatch((0.1, 0.1), 0.8, 0.8, 
                          boxstyle="round,pad=0.05", 
                          edgecolor='#667eea', facecolor='#f0f0f0', 
                          linewidth=3, transform=ax.transAxes)
    ax.add_patch(rect)
    
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis('off')
    
    plt.tight_layout()
    plt.savefig(output_file, dpi=150, bbox_inches='tight', facecolor='white')
    print(f"✅ Placeholder image saved to: {output_file}")
    plt.close()

if __name__ == '__main__':
    import os
    
    # 确保images目录存在
    os.makedirs('images', exist_ok=True)
    
    print("🎨 Generating 25-keypoint schema visualizations...\n")
    
    # 生成示意图
    create_keypoint_schema_visualization('images/keypoint_schema_25.png')
    
    # 也生成一个简单的占位符
    create_simple_placeholder('images/keypoint_schema_25_placeholder.png')
    
    print("\n✨ Done! Images saved to 'images/' directory")
    print("\n📝 Usage:")
    print("   - Use keypoint_schema_25.png as the main demonstration image")
    print("   - Use keypoint_schema_25_placeholder.png as a temporary placeholder")
