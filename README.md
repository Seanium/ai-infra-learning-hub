# AI Infra 学习索引

在线浏览：https://seanium.github.io/ai-infra-learning-hub/

## 01 · 并行体系结构与底层硬件

| 课程 / 文档 | 在线阅读 | 核心知识点 |
| :--- | :--- | :--- |
| [Stanford CS149](https://github.com/Seanium/stanford-cs149-cn) | [精学](https://seanium.github.io/stanford-cs149-cn/guide/) · [译文](https://seanium.github.io/stanford-cs149-cn/) | 多核 SIMD/ISPC、异步 DAG 任务池、CUDA 渲染器、缓存一致性、Trainium2 NKI 与 GPU 内核实验 |
| [CMU 15-418 / 15-618](https://github.com/Seanium/cmu-15418-2026-cn) | [精学](https://seanium.github.io/cmu-15418-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-15418-2026-cn/) | 乱序执行 ILP、监听/目录一致性、片上互连网络、无锁结构、事务内存、TLB 与内存一致性模型 |

## 02 · GPU 内核编程

| 课程 / 文档 | 在线阅读 | 核心知识点 |
| :--- | :--- | :--- |
| [GPU & Triton Puzzles](https://github.com/Seanium/gpu-triton-puzzles-interactive) | [精学](https://seanium.github.io/gpu-triton-puzzles-interactive/) | CUDA 与 Triton 分块编程：线程映射、越界掩码、Shared Memory 归约、卷积与矩阵乘法 |
| [NVIDIA CUDA Programming Guide](https://github.com/Seanium/cuda-programming-guide-cn) | [精学](https://seanium.github.io/cuda-programming-guide-cn/guide/) · [译文](https://seanium.github.io/cuda-programming-guide-cn/) | SIMT/Tile 模型、Streams/Graphs、Unified Memory、TMA、PDL、Green Contexts、CLC、VMM 与内存/执行模型 |
| [Triton & Gluon Tutorials](https://github.com/Seanium/triton-tutorials-cn) | [精学](https://seanium.github.io/triton-tutorials-cn/guide/) · [译文](https://seanium.github.io/triton-tutorials-cn/) | Vector Add、Fused Softmax、L2 Swizzle GEMM、FlashAttention，以及 Gluon 的 TMA、WGMMA、tcgen05 与 2-CTA |
| [siboehm / SGEMM_CUDA](https://github.com/Seanium/sgemm-cuda-cn) | [精学](https://seanium.github.io/sgemm-cuda-cn/guide/) · [译文](https://seanium.github.io/sgemm-cuda-cn/) | CUDA SGEMM 调优：合并访存、Shared Memory 分块、寄存器分块、float4 向量化与 Warptiling |
| [GPU MODE Lectures](https://github.com/Seanium/gpu-mode-lectures-cn) | [精学](https://seanium.github.io/gpu-mode-lectures-cn/guide/) · [译文](https://seanium.github.io/gpu-mode-lectures-cn/) | CUDA 性能调优、FlashAttention/FA3/Ring Attention、Triton/Gluon/CuTe/SASS、量化与数值学、NCCL/Iris、ThunderKittens/Mirage/Lean PTX |
| [MLC 2026: Modern GPU](https://github.com/Seanium/mlc-modern-gpu-cn) | [精学](https://seanium.github.io/mlc-modern-gpu-cn/guide/) · [译文](https://seanium.github.io/mlc-modern-gpu-cn/) | Blackwell 架构、TIRx 编译降级、TMA/TMEM、Warp Specialization、2-CTA GEMM 与 FlashAttention-4 |

## 03 · 框架内核、编译与高效 AI

| 课程 / 文档 | 在线阅读 | 核心知识点 |
| :--- | :--- | :--- |
| [CMU 10-414 / 714 DLSys](https://github.com/Seanium/cmu-dlsys-2026-cn) | [精学](https://seanium.github.io/cmu-dlsys-2026-cn/guide/) · [译文](https://seanium.github.io/cmu-dlsys-2026-cn/) | 自动微分、`nn`/`optim`、C++/CUDA Strided NDArray、卷积 Im2col、ResNet/LSTM 与 `needle` 实现 |
| [MLC Classic](https://github.com/Seanium/mlc-book-cn) | [精学](https://seanium.github.io/mlc-book-cn/guide/) · [译文](https://seanium.github.io/mlc-book-cn/) | IRModule、TensorIR 循环调度变换、自动程序优化、计算图融合与 GPU 线程轴绑定 |
| [MIT 6.5940](https://github.com/Seanium/mit-65940-2026-cn) | [精学](https://seanium.github.io/mit-65940-2026-cn/guide/) · [译文](https://seanium.github.io/mit-65940-2026-cn/) | 2:4 剪枝、PTQ/QAT/SmoothQuant/AWQ/QServe 量化、NAS/OFA、MCUNet、稀疏注意力与扩散加速 |
| [Harvard CS249r / MLSysBook](https://github.com/Seanium/harvard-mlsysbook-cn) | [精学](https://seanium.github.io/harvard-mlsysbook-cn/guide/) · [译文](https://seanium.github.io/harvard-mlsysbook-cn/) | AI 硬件、编译栈、数据流水线、分布式训练、模型压缩、Serving 与 MLOps 系统工程 |

## 04 · 大模型预训练与扩展

| 课程 / 文档 | 在线阅读 | 核心知识点 |
| :--- | :--- | :--- |
| [How To Scale Your Model](https://github.com/Seanium/scaling-book-cn) | [精学](https://seanium.github.io/scaling-book-cn/guide/) · [译文](https://seanium.github.io/scaling-book-cn/) | Roofline 建模、TPU/GPU 互连拓扑、张量 Sharding 通信代价、训练与推理显存/算力分析 |
| [The Ultra-Scale Playbook](https://github.com/Seanium/ultrascale-playbook-cn) | [精学](https://seanium.github.io/ultrascale-playbook-cn/guide/) · [译文](https://seanium.github.io/ultrascale-playbook-cn/) | 显存账本、DP/ZeRO-1/2/3、张量并行 TP、序列/上下文并行 SP/CP、1F1B 流水线与 MoE 专家并行 |
| [The Smol Training Playbook](https://github.com/Seanium/smol-training-playbook-cn) | [精学](https://seanium.github.io/smol-training-playbook-cn/guide/) · [译文](https://seanium.github.io/smol-training-playbook-cn/) | 架构消融、预训练数据配方与退火、长上下文扩展、SFT/DPO/GRPO 后训练与 SmolLM3 实践 |
| [Stanford CS336](https://github.com/Seanium/stanford-cs336-2026-cn) | [精学](https://seanium.github.io/stanford-cs336-2026-cn/guide/) · [译文](https://seanium.github.io/stanford-cs336-2026-cn/) | BPE 分词、Transformer 与优化器、GPU 内核与分布式训练、Chinchilla 缩放律、数据工程与对齐 |

## 05 · 大模型推理引擎

| 课程 / 文档 | 在线阅读 | 核心知识点 |
| :--- | :--- | :--- |
| [Nano-vLLM → vLLM V1](https://github.com/Seanium/nano-vllm-interactive) | [精学](https://seanium.github.io/nano-vllm-interactive/) | PagedAttention 显存块管理、前缀哈希缓存、Continuous Batching、CUDA Graphs 与 vLLM V1 架构 |
| [Zero-to-SGLang](https://github.com/Seanium/zero-to-sglang-interactive) | [精学](https://seanium.github.io/zero-to-sglang-interactive/) | RadixAttention 前缀树 KV 复用、零开销 CPU 调度器、Chunked Prefill、FlashInfer/Triton 算子与多卡推理 |
| [Stanford CS349D](https://github.com/Seanium/stanford-cs349d-interactive) | [精学](https://seanium.github.io/stanford-cs349d-interactive/) | KV Cache 显存管理、Prefill/Decode 分离、投机解码、MoE 推理通信优化与多节点 SLO 调度 |
