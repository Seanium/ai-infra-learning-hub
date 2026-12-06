# AI Infra & Parallel Systems 学习导航

面向 AI 基础设施（AI Infra）、GPU 底层编程、机器学习编译、大模型分布式训练与高性能推理引擎的系统化中文开源学习站总索引。收录全部 **17 个独立站点**（累计 **512+ 独立章节页面**），其中 **13 个站点提供「交互精学版 + 完整讲义/译文版」双版本对照**，所有站点均支持逐章独立本地阅读进度记忆、MathJax 3 公式复制与深浅主题切换。

## 在线导航页

- 交互式学习导航与路线图：https://seanium.github.io/ai-infra-learning-hub/

---

## 一、并行体系结构与底层硬件（Parallel Architecture & Hardware）

| 项目 | 版本形态 | 规模 | 在线入口 | 源码仓库 | 核心内容 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Stanford CS149: Parallel Computing (Fall 2025/2026)** | 双版本 | 25 节 / 50 页 | [交互精学](https://seanium.github.io/stanford-cs149-cn/guide/) · [精译版](https://seanium.github.io/stanford-cs149-cn/) | [stanford-cs149-cn](https://github.com/Seanium/stanford-cs149-cn) | 多核 SIMD/ISPC、任务调度、GPU/CUDA、AI 加速器与 Trainium2 NKI、缓存一致性与 5 套官方 Lab 源码 |
| **CMU 15-418 / 15-618: Parallel Computer Architecture (Fall 2026)** | 双版本 | 24 节 / 48 页 | [交互精学](https://seanium.github.io/cmu-15418-2026-cn/guide/) · [精译版](https://seanium.github.io/cmu-15418-2026-cn/) | [cmu-15418-2026-cn](https://github.com/Seanium/cmu-15418-2026-cn) | 乱序执行 ILP、监听与目录缓存一致性、片上互连网络、无锁结构、事务内存、TLB、内存一致性与分布式 DL |

## 二、GPU Kernel 工程与底层编程（GPU Kernel Programming）

| 项目 | 版本形态 | 规模 | 在线入口 | 源码仓库 | 核心内容 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **GPU Puzzles (CUDA) × Triton Puzzles** | 交互精学 | 12 页 / 26 题 | [交互精学](https://seanium.github.io/gpu-triton-puzzles-interactive/) | [gpu-triton-puzzles-interactive](https://github.com/Seanium/gpu-triton-puzzles-interactive) | CUDA 14 题与 Triton 12 题逐题剖析、线程块/内存网格可视化与完整参考解 |
| **siboehm / SGEMM_CUDA** | 双版本 | 11 节 / 22 页 | [交互精学](https://seanium.github.io/sgemm-cuda-cn/guide/) · [精译版](https://seanium.github.io/sgemm-cuda-cn/) | [sgemm-cuda-cn](https://github.com/Seanium/sgemm-cuda-cn) | 从 Naive CUDA 到逼近 cuBLAS 的全部 12 个 SGEMM Kernel 逐行优化、Bank Conflict 与 Warptiling |
| **GPU MODE Lectures** | 双版本 | 9 节 / 18 页 | [交互精学](https://seanium.github.io/gpu-mode-lectures-cn/guide/) · [精译版](https://seanium.github.io/gpu-mode-lectures-cn/) | [gpu-mode-lectures-cn](https://github.com/Seanium/gpu-mode-lectures-cn) | PyTorch Profiler、CUDA/Triton 实战、FlashAttention、低比特量化与前沿 GPU 系统工程讲座 |
| **MLC 2026: Modern GPU Programming for MLSys** | 双版本 | 20 节 / 40 页 | [交互精学](https://seanium.github.io/mlc-modern-gpu-cn/guide/) · [精译版](https://seanium.github.io/mlc-modern-gpu-cn/) | [mlc-modern-gpu-cn](https://github.com/Seanium/mlc-modern-gpu-cn) | NVIDIA Blackwell 微架构、TIRx 编程语言、TMA/TMEM、2-CTA GEMM 与 FlashAttention-4 |

## 三、机器学习编译、框架内核与高效系统（ML Compilers, Frameworks & Efficient AI）

| 项目 | 版本形态 | 规模 | 在线入口 | 源码仓库 | 核心内容 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **CMU 10-414 / 10-714: Deep Learning Systems (Fall 2026)** | 双版本 | 30 节 / 60 页 | [交互精学](https://seanium.github.io/cmu-dlsys-2026-cn/guide/) · [精译版](https://seanium.github.io/cmu-dlsys-2026-cn/) | [cmu-dlsys-2026-cn](https://github.com/Seanium/cmu-dlsys-2026-cn) | 全部 24 讲 + 5 套官方 `needle` 作业源码，从零手写反向自动微分、`nn`/`optim` 与 C++/CUDA NDArray 后端 |
| **MLC Classic: Machine Learning Compilation** | 双版本 | 12 节 / 24 页 | [交互精学](https://seanium.github.io/mlc-book-cn/guide/) · [精译版](https://seanium.github.io/mlc-book-cn/) | [mlc-book-cn](https://github.com/Seanium/mlc-book-cn) | TensorIR 抽象与调度变换、计算图优化、端到端模型执行与 GPU 线程轴绑定 |
| **MIT 6.5940: TinyML & Efficient AI Computing (Fall 2026)** | 双版本 | 22 节 / 44 页 | [交互精学](https://seanium.github.io/mit-65940-2026-cn/guide/) · [精译版](https://seanium.github.io/mit-65940-2026-cn/) | [mit-65940-2026-cn](https://github.com/Seanium/mit-65940-2026-cn) | 剪枝与 2:4 稀疏、量化（PTQ/QAT/SmoothQuant/AWQ/QServe）、NAS/OFA、长上下文、扩散模型加速与 Lab 1 |
| **Harvard CS249r / MLSysBook** | 双版本 | 34 节 / 68 页 | [交互精学](https://seanium.github.io/harvard-mlsysbook-cn/guide/) · [精译版](https://seanium.github.io/harvard-mlsysbook-cn/) | [harvard-mlsysbook-cn](https://github.com/Seanium/harvard-mlsysbook-cn) | 涵盖 Vol I（16 章）与 Vol II（17 章）全书及 417 张架构图，覆盖单机到集群的全栈 ML 系统工程 |

## 四、大模型预训练与超大规模扩展（LLM Training & Scaling）

| 项目 | 版本形态 | 规模 | 在线入口 | 源码仓库 | 核心内容 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Google DeepMind: How To Scale Your Model** | 双版本 | 13 节 / 26 页 | [交互精学](https://seanium.github.io/scaling-book-cn/guide/) · [精译版](https://seanium.github.io/scaling-book-cn/) | [scaling-book-cn](https://github.com/Seanium/scaling-book-cn) | Roofline 第一性原理、TPU/GPU 通信模型、张量切分（Sharding）、大模型训练与推理显存/算力建模 |
| **Hugging Face: The Ultra-Scale Playbook** | 双版本 | 10 节 / 20 页 | [交互精学](https://seanium.github.io/ultrascale-playbook-cn/guide/) · [精译版](https://seanium.github.io/ultrascale-playbook-cn/) | [ultrascale-playbook-cn](https://github.com/Seanium/ultrascale-playbook-cn) | 5D 并行（DP/TP/PP/CP/EP）、ZeRO 优化器切分、集合通信隐藏与千卡集群训练实证 |
| **Hugging Face: The Smol Training Playbook** | 双版本 | 11 节 / 22 页 | [交互精学](https://seanium.github.io/smol-training-playbook-cn/guide/) · [精译版](https://seanium.github.io/smol-training-playbook-cn/) | [smol-training-playbook-cn](https://github.com/Seanium/smol-training-playbook-cn) | SmolLM3 端到端预训练架构决策、数据配比、长上下文扩展、后训练对齐与 90 个原生交互图表 |
| **Stanford CS336: Language Modeling from Scratch (Spring 2026)** | 双版本 | 12 节 / 24 页 | [交互精学](https://seanium.github.io/stanford-cs336-2026-cn/guide/) · [精译版](https://seanium.github.io/stanford-cs336-2026-cn/) | [stanford-cs336-2026-cn](https://github.com/Seanium/stanford-cs336-2026-cn) | 从零实现语言模型全流程：Transformer 架构、底层系统优化、Scaling Laws、数据工程与后训练对齐 |

## 五、大模型推理引擎与 Serving 基础设施（LLM Inference & Serving）

| 项目 | 版本形态 | 规模 | 在线入口 | 源码仓库 | 核心内容 |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Nano-vLLM 源码精读与 vLLM V1 进阶指南** | 交互精学 | 10 页 | [交互精学](https://seanium.github.io/nano-vllm-interactive/) | [nano-vllm-interactive](https://github.com/Seanium/nano-vllm-interactive) | 逐行拆解极简 1,200 行推理引擎源码，衔接生产级 vLLM V1 调度、PagedAttention 与前缀缓存 |
| **SGLang 推理引擎源码精学（zero-to-sglang × mini-sglang）** | 交互精学 | 13 页 | [交互精学](https://seanium.github.io/zero-to-sglang-interactive/) | [zero-to-sglang-interactive](https://github.com/Seanium/zero-to-sglang-interactive) | 结合真实源码拆解 RadixAttention 前缀树缓存、零开销调度、Continuous Batching 与 CUDA Graphs |
| **Stanford CS349D: AI Inference Infrastructure (Spring 2026)** | 交互精学 | 11 页 | [交互精学](https://seanium.github.io/stanford-cs349d-interactive/) | [stanford-cs349d-interactive](https://github.com/Seanium/stanford-cs349d-interactive) | 前沿大模型推理基础设施：KV Cache 显存管理、PD 分离、投机解码、MoE 路由与大规模 Serving 调度 |

---

## 推荐学习路线

1. **并行计算与体系结构入门**：`Stanford CS149` → `CMU 15-418` → `Google DeepMind Scaling Book`
2. **GPU Kernel 极致优化**：`GPU/Triton Puzzles` → `SGEMM_CUDA` → `GPU MODE Lectures` → `MLC 2026 Modern GPU (Blackwell)`
3. **深度学习框架与编译器内核**：`CMU 10-414/714 DLSys` → `MLC Classic` → `MIT 6.5940` → `MLC 2026 Modern GPU`
4. **大模型预训练与集群系统**：`Scaling Book` → `Ultra-Scale Playbook` → `Stanford CS336` → `Smol Training Playbook`
5. **高性能 LLM 推理引擎**：`Nano-vLLM` → `Zero-to-SGLang` → `Stanford CS349D` → `MIT 6.5940 (Quantization & Long-Context)`
6. **全栈系统体系化查漏补缺**：`Harvard CS249r / MLSysBook`（横向贯通硬件、编译器、数据、训练与运维全生命周期）
