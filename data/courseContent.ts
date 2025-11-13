export const courseContentBySlug: Record<string, string> = {
  robotics: `
Robotics: Core Notes

Definition: Robotics integrates perception, planning, and control to build embodied agents that sense, decide, and act.
Key sub-systems:
- Perception: Cameras/LiDAR -> feature extraction -> state estimation (e.g., SLAM; EKF).
- Planning: Motion planning (e.g., RRT*, A*), trajectory optimization, task planning.
- Control: Feedback control (PID, LQR), model predictive control (MPC) for constraints.
- Actuation: Motors/servos; kinematics/dynamics (forward/inverse).
Classical stacks:
- Sense (sensor fusion) -> Plan (path/trajectory) -> Act (control).
Safety & reliability:
- Redundancy in sensing, collision avoidance, fault detection.
Common frameworks: ROS/ROS 2 (nodes, topics, services, TF), Gazebo/Isaac Sim for simulation.
Evaluation: Repeatability, accuracy, latency, robustness to noise, energy use.
`,
  "artificial-intelligence": `
Artificial Intelligence: Core Notes

Definition: AI builds agents that perceive their environment and act to maximize expected utility.
Foundations:
- State/Action/Reward: Agent interacts with an environment (MDP formalism).
- Search: Uninformed (BFS/DFS); informed (A*, heuristic search); adversarial (minimax, alpha–beta).
- Knowledge: Propositional and first-order logic; ontologies; knowledge graphs.
- Reasoning: Inference (forward/backward chaining), probabilistic reasoning (Bayes nets).
- Planning: STRIPS/PDDL; goal-directed action sequencing; HTN planning.
Modern AI:
- Learning-enabled agents, perception via deep nets, and tool use via APIs.
Evaluation: Task success rate, sample efficiency, generalization beyond seen states, safety constraints.
`,
  "machine-learning": `
Machine Learning: Core Notes

Definition: ML learns patterns from data to make predictions or decisions without hard-coded rules.
Taxonomy:
- Supervised: classification, regression (loss: cross-entropy, MSE).
- Unsupervised: clustering (k-means), dimensionality reduction (PCA), density modeling.
- Self/Semi/Weakly-supervised: leverage unlabeled data or weak labels.
Models:
- Linear/Logistic regression; trees/ensembles (Random Forest, XGBoost); SVMs.
- Neural networks: CNNs (vision), RNNs/Transformers (sequence), attention mechanisms.
Generalization:
- Bias-variance tradeoff; regularization (L2, dropout); cross-validation; early stopping.
Evaluation:
- Holdout/validation/test splits; metrics (accuracy, F1, ROC-AUC); calibration; drift monitoring.
MLOps:
- Data versioning, reproducibility, CI for models, monitoring in production.
`,
}


