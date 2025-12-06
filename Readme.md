VidyaVichar Code Similarity Analysis
Project Overview

This project performs a comprehensive multi-level code similarity analysis on 18 VidyaVichar MERN stack projects. The goal is to identify coding patterns, detect potential code reuse, and analyze implementation diversity using textual, structural, and semantic techniques.

Dataset Statistics

The analysis covered a significant codebase:

    Total Projects: 18 

Total Files: 700

Total Lines of Code: 244,042

Key File Types: JavaScript (Logic), JSX (UI), JSON (Config), and CSS (Styling).

Methodology

The analysis pipeline follows a multi-stage process:
1. Preprocessing

Before analysis, raw code undergoes cleaning:

    Comment Removal: Stripping single-line and multi-line comments.

Normalization: Standardizing whitespace and indentation.

Filtering: Excluding dependencies like node_modules, builds, and .git folders.

2. Similarity Metrics

The project utilizes three distinct levels of analysis:

    Level 1: Textual Similarity

        Difflib Sequence Matching: Compares character sequences (Avg Similarity: 28.13%).

Levenshtein Distance: Measures edit distance between code strings (Avg Similarity: 60.72%).

TF-IDF + Cosine Similarity: Analyzes shared vocabulary and keyword patterns (Avg Similarity: 59.81%).

Level 2: Structural Similarity

    AST Analysis: Extracts Abstract Syntax Tree features, API routes, and Mongoose schemas to compare architecture (Avg Similarity: 34.59%).

Level 3: Semantic Similarity

    Code Embeddings: Uses the all-MiniLM-L6-v2 model to understand functional logic (Avg Similarity: 80.70%).

Key Findings

    Code Reuse: High similarity scores (>0.95) were detected in specific clusters, with Team_28 and Team_32 showing nearly identical code.

Implementation Clusters:

    Cluster A: High similarity group (Teams 13, 21, 22, 28, 29, 32) suggesting shared templates.

Cluster B: Standard implementations (Teams 03, 05, etc.).

Cluster C: Unique or minimal approaches (Teams 10, 16, 31, 33).

Logic vs. Structure: Teams often solved problems with similar logic (high semantic scores) even when their architectural choices differed (low structural scores).

Visualization Dashboard

The project includes a Streamlit dashboard featuring:

    Heatmaps: Color-coded matrices showing similarity between project pairs.

Network Graphs: Visualizations of project clusters and connections.

Distribution Plots: Histograms displaying the frequency of similarity scores.

Insights Page: Automated interpretation of the analysis results.

Tech Stack

    Language: Python 

Libraries: Streamlit, NetworkX, Scikit-learn, Difflib, Python-Levenshtein, Sentence-Transformers
