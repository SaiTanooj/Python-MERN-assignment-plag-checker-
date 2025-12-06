
import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from pathlib import Path
import json

# Page configuration
st.set_page_config(
    page_title="VidyaVichar Similarity Analysis",
    page_icon="📊",
    layout="wide"
)

# Custom CSS
st.markdown("""
<style>
    .main-header {
        font-size: 3rem;
        font-weight: bold;
        text-align: center;
        color: #1f77b4;
        margin-bottom: 2rem;
    }
    .metric-card {
        background-color: #f0f2f6;
        padding: 1rem;
        border-radius: 0.5rem;
        margin: 0.5rem 0;
    }
    .stTabs [data-baseweb="tab-list"] {
        gap: 2rem;
    }
</style>
""", unsafe_allow_html=True)

# Title
st.markdown('<p class="main-header">🎓 VidyaVichar Code Similarity Analysis</p>', unsafe_allow_html=True)
st.markdown("### CS6.302 - Assignment 3 - Question 1")
st.markdown("---")

# Load data
@st.cache_data
def load_data():
    results_dir = Path("results")

    # Load summary statistics
    with open(results_dir / "summary_statistics.json", 'r') as f:
        summary_stats = json.load(f)

    # Load preprocessing summary
    df_summary = pd.read_csv(results_dir / "preprocessing_summary.csv")

    # Load similarity matrices
    similarities = {}
    similarity_files = {
        "Textual (Difflib)": "similarity_matrix_textual_difflib.csv",
        "Textual (Levenshtein)": "similarity_matrix_textual_levenshtein.csv",
        "Textual (TF-IDF)": "similarity_matrix_textual_tfidf.csv",
        "Structural (AST)": "similarity_matrix_structural_ast.csv",
    }

    # Try to load semantic if exists
    semantic_file = results_dir / "similarity_matrix_semantic_embeddings.csv"
    if semantic_file.exists():
        similarity_files["Semantic (Embeddings)"] = "similarity_matrix_semantic_embeddings.csv"

    for name, filename in similarity_files.items():
        try:
            df = pd.read_csv(results_dir / filename, index_col=0)
            similarities[name] = df
        except:
            pass

    return summary_stats, df_summary, similarities

try:
    summary_stats, df_summary, similarities = load_data()
    data_loaded = True
except Exception as e:
    st.error(f"Error loading data: {e}")
    st.info("Please make sure you've run the analysis notebook first!")
    data_loaded = False

if data_loaded:
    # Sidebar
    st.sidebar.title("📋 Navigation")
    page = st.sidebar.radio(
        "Select Page:",
        ["Overview", "Preprocessing Summary", "Similarity Analysis", "Visualizations", "Insights"]
    )

    # OVERVIEW PAGE
    if page == "Overview":
        st.header("📊 Analysis Overview")

        col1, col2, col3, col4 = st.columns(4)

        with col1:
            st.metric(
                "Total Projects",
                summary_stats["total_projects"],
                help="Number of VidyaVichar projects analyzed"
            )

        with col2:
            st.metric(
                "Total Files",
                f"{summary_stats['total_files']:,}",
                help="Total code files analyzed"
            )

        with col3:
            st.metric(
                "Lines of Code",
                f"{summary_stats['total_loc']:,}",
                help="Total lines of code across all projects"
            )

        with col4:
            st.metric(
                "React Components",
                summary_stats['total_react_components'],
                help="Total React components found"
            )

        st.markdown("---")

        # Key Statistics
        col1, col2 = st.columns(2)

        with col1:
            st.subheader("📁 File Type Distribution")
            file_types = summary_stats['file_types']
            fig, ax = plt.subplots(figsize=(8, 6))
            colors = plt.cm.Set3(range(len(file_types)))
            ax.pie(
                file_types.values(),
                labels=[f".{k} ({v})" for k, v in file_types.items()],
                autopct='%1.1f%%',
                colors=colors,
                startangle=90
            )
            ax.set_title("File Type Distribution", fontweight='bold', fontsize=14)
            st.pyplot(fig)
            plt.close()

        with col2:
            st.subheader("📈 Average Statistics")
            averages = summary_stats['averages']
            avg_df = pd.DataFrame([
                {"Metric": "Files per Project", "Average": f"{averages['files_per_project']:.1f}"},
                {"Metric": "LOC per Project", "Average": f"{averages['loc_per_project']:.1f}"},
                {"Metric": "Components per Project", "Average": f"{averages['components_per_project']:.1f}"},
                {"Metric": "Routes per Project", "Average": f"{averages['routes_per_project']:.1f}"},
                {"Metric": "Models per Project", "Average": f"{averages['models_per_project']:.1f}"},
            ])
            st.dataframe(avg_df, hide_index=True, use_container_width=True)

        st.markdown("---")
        st.subheader("🔍 About This Analysis")
        st.markdown("""
        This dashboard presents the results of a comprehensive code similarity analysis 
        of 21+ VidyaVichar MERN stack implementations.

        **Analysis Levels:**
        - **Textual Similarity**: Using difflib, Levenshtein distance, and TF-IDF
        - **Structural Similarity**: AST features, API routes, and database schemas
        - **Semantic Similarity**: Code embeddings for function-level meaning

        Navigate through the pages using the sidebar to explore detailed results!
        """)

    # PREPROCESSING SUMMARY PAGE
    elif page == "Preprocessing Summary":
        st.header("📝 Preprocessing Summary")

        st.subheader("Project Statistics Table")
        st.dataframe(
            df_summary.sort_values('loc', ascending=False),
            use_container_width=True,
            hide_index=True
        )

        st.markdown("---")

        # Visualizations
        col1, col2 = st.columns(2)

        with col1:
            st.subheader("Lines of Code by Project")
            fig, ax = plt.subplots(figsize=(10, 8))
            df_sorted = df_summary.sort_values('loc', ascending=True)
            ax.barh(df_sorted['team'], df_sorted['loc'], color='steelblue')
            ax.set_xlabel('Lines of Code', fontweight='bold')
            ax.set_ylabel('Team', fontweight='bold')
            ax.set_title('Lines of Code by Project', fontweight='bold', fontsize=14)
            plt.tight_layout()
            st.pyplot(fig)
            plt.close()

        with col2:
            st.subheader("React Components by Project")
            fig, ax = plt.subplots(figsize=(10, 8))
            df_sorted = df_summary.sort_values('react_components', ascending=True)
            ax.barh(df_sorted['team'], df_sorted['react_components'], color='coral')
            ax.set_xlabel('Number of Components', fontweight='bold')
            ax.set_ylabel('Team', fontweight='bold')
            ax.set_title('React Components by Project', fontweight='bold', fontsize=14)
            plt.tight_layout()
            st.pyplot(fig)
            plt.close()

        st.markdown("---")

        col1, col2 = st.columns(2)

        with col1:
            st.subheader("Express Routes by Project")
            fig, ax = plt.subplots(figsize=(10, 8))
            df_sorted = df_summary.sort_values('express_routes', ascending=True)
            ax.barh(df_sorted['team'], df_sorted['express_routes'], color='lightgreen')
            ax.set_xlabel('Number of Routes', fontweight='bold')
            ax.set_ylabel('Team', fontweight='bold')
            ax.set_title('Express Routes by Project', fontweight='bold', fontsize=14)
            plt.tight_layout()
            st.pyplot(fig)
            plt.close()

        with col2:
            st.subheader("Mongoose Models by Project")
            fig, ax = plt.subplots(figsize=(10, 8))
            df_sorted = df_summary.sort_values('mongoose_models', ascending=True)
            ax.barh(df_sorted['team'], df_sorted['mongoose_models'], color='plum')
            ax.set_xlabel('Number of Models', fontweight='bold')
            ax.set_ylabel('Team', fontweight='bold')
            ax.set_title('Mongoose Models by Project', fontweight='bold', fontsize=14)
            plt.tight_layout()
            st.pyplot(fig)
            plt.close()

    # SIMILARITY ANALYSIS PAGE
    elif page == "Similarity Analysis":
        st.header("🔍 Similarity Analysis")

        # Metric selector
        selected_metric = st.selectbox(
            "Select Similarity Metric:",
            list(similarities.keys())
        )

        if selected_metric:
            matrix = similarities[selected_metric].values
            teams = list(similarities[selected_metric].index)

            # Statistics
            mask = ~np.eye(len(teams), dtype=bool)
            avg_sim = matrix[mask].mean()
            std_sim = matrix[mask].std()
            min_sim = matrix[mask].min()
            max_sim = matrix[mask].max()

            col1, col2, col3, col4 = st.columns(4)
            col1.metric("Average", f"{avg_sim:.4f}")
            col2.metric("Std Dev", f"{std_sim:.4f}")
            col3.metric("Min", f"{min_sim:.4f}")
            col4.metric("Max", f"{max_sim:.4f}")

            st.markdown("---")

            # Heatmap
            st.subheader(f"Similarity Heatmap - {selected_metric}")

            fig, ax = plt.subplots(figsize=(14, 12))
            sns.heatmap(
                matrix,
                xticklabels=teams,
                yticklabels=teams,
                cmap='YlOrRd',
                annot=len(teams) <= 15,
                fmt='.2f' if len(teams) <= 15 else '',
                square=True,
                cbar_kws={'label': 'Similarity Score'},
                vmin=0,
                vmax=1,
                ax=ax
            )
            ax.set_title(f'{selected_metric} - Similarity Heatmap', 
                        fontweight='bold', fontsize=16)
            plt.xticks(rotation=45, ha='right')
            plt.tight_layout()
            st.pyplot(fig)
            plt.close()

            st.markdown("---")

            # Top pairs
            col1, col2 = st.columns(2)

            with col1:
                st.subheader("🔗 Most Similar Pairs")
                pairs = []
                for i in range(len(teams)):
                    for j in range(i+1, len(teams)):
                        pairs.append((teams[i], teams[j], matrix[i][j]))
                pairs.sort(key=lambda x: x[2], reverse=True)

                top_pairs = pairs[:10]
                df_top = pd.DataFrame(top_pairs, columns=['Team 1', 'Team 2', 'Similarity'])
                df_top['Similarity'] = df_top['Similarity'].apply(lambda x: f"{x:.4f}")
                st.dataframe(df_top, hide_index=True, use_container_width=True)

            with col2:
                st.subheader("🔀 Least Similar Pairs")
                bottom_pairs = pairs[-10:]
                df_bottom = pd.DataFrame(bottom_pairs, columns=['Team 1', 'Team 2', 'Similarity'])
                df_bottom['Similarity'] = df_bottom['Similarity'].apply(lambda x: f"{x:.4f}")
                st.dataframe(df_bottom, hide_index=True, use_container_width=True)

    # VISUALIZATIONS PAGE
    elif page == "Visualizations":
        st.header("📊 Visualizations")

        viz_type = st.radio(
            "Select Visualization Type:",
            ["Heatmaps", "Network Graphs", "Clusters", "Distributions", "Comparisons"],
            horizontal=True
        )

        results_dir = Path("results")

        if viz_type == "Heatmaps":
            st.subheader("Similarity Heatmaps")
            for metric in similarities.keys():
                metric_file = metric.lower().replace(' ', '_').replace('(', '').replace(')', '')
                img_path = results_dir / f"heatmap_{metric_file}.png"
                if img_path.exists():
                    st.markdown(f"#### {metric}")
                    st.image(str(img_path), use_container_width=True)

        elif viz_type == "Network Graphs":
            st.subheader("Network Graphs")
            for metric in similarities.keys():
                metric_file = metric.lower().replace(' ', '_').replace('(', '').replace(')', '')
                img_path = results_dir / f"network_{metric_file}.png"
                if img_path.exists():
                    st.markdown(f"#### {metric}")
                    st.image(str(img_path), use_container_width=True)

        elif viz_type == "Clusters":
            st.subheader("Clustered Networks")
            for metric in similarities.keys():
                metric_file = metric.lower().replace(' ', '_').replace('(', '').replace(')', '')
                img_path = results_dir / f"clusters_{metric_file}.png"
                if img_path.exists():
                    st.markdown(f"#### {metric}")
                    st.image(str(img_path), use_container_width=True)

        elif viz_type == "Distributions":
            st.subheader("Similarity Distributions")
            img_path = results_dir / "distribution_similarities.png"
            if img_path.exists():
                st.image(str(img_path), use_container_width=True)

        elif viz_type == "Comparisons":
            st.subheader("Metric Comparisons")

            col1, col2 = st.columns(2)

            with col1:
                img_path = results_dir / "bar_average_similarities.png"
                if img_path.exists():
                    st.markdown("#### Average Similarities")
                    st.image(str(img_path), use_container_width=True)

            with col2:
                img_path = results_dir / "correlation_between_metrics.png"
                if img_path.exists():
                    st.markdown("#### Metric Correlations")
                    st.image(str(img_path), use_container_width=True)

    # INSIGHTS PAGE
    elif page == "Insights":
        st.header("💡 Key Insights")

        st.subheader("📊 Similarity Metrics Comparison")

        # Create comparison table
        comparison_data = []
        for metric, df in similarities.items():
            matrix = df.values
            mask = ~np.eye(len(df), dtype=bool)
            comparison_data.append({
                'Metric': metric,
                'Average': f"{matrix[mask].mean():.4f}",
                'Std Dev': f"{matrix[mask].std():.4f}",
                'Min': f"{matrix[mask].min():.4f}",
                'Max': f"{matrix[mask].max():.4f}",
                'Median': f"{np.median(matrix[mask]):.4f}"
            })

        df_comparison = pd.DataFrame(comparison_data)
        st.dataframe(df_comparison, hide_index=True, use_container_width=True)

        st.markdown("---")

        st.subheader("🔍 Analysis Findings")

        # Interpretations
        for metric, df in similarities.items():
            matrix = df.values
            mask = ~np.eye(len(df), dtype=bool)
            avg_sim = matrix[mask].mean()

            with st.expander(f"**{metric}** - Avg Similarity: {avg_sim:.3f}"):
                if avg_sim > 0.5:
                    st.success("**HIGH similarity** - Suggests common patterns, possible code reuse, or similar architectural choices.")
                elif avg_sim > 0.3:
                    st.info("**MODERATE similarity** - Teams followed similar approaches but with distinct implementations.")
                else:
                    st.warning("**LOW similarity** - Indicates diverse implementations and coding styles.")

                # Additional insights
                teams = list(df.index)
                pairs = []
                for i in range(len(teams)):
                    for j in range(i+1, len(teams)):
                        pairs.append((teams[i], teams[j], matrix[i][j]))
                pairs.sort(key=lambda x: x[2], reverse=True)

                top_pair = pairs[0]
                st.write(f"**Most Similar Pair:** {top_pair[0]} ↔ {top_pair[1]} ({top_pair[2]:.4f})")

        st.markdown("---")

        st.subheader("📝 Recommendations")
        st.markdown("""
        Based on the analysis:

        1. **Code Reuse Patterns**: High textual similarity between certain teams may indicate:
           - Shared code repositories or templates
           - Similar tutorial/documentation sources
           - Potential collaboration (investigate further)

        2. **Structural Consistency**: Moderate structural similarity suggests:
           - Common MERN stack best practices
           - Standard project organization patterns
           - Similar API design approaches

        3. **Implementation Diversity**: Lower semantic similarity indicates:
           - Different problem-solving approaches
           - Varied levels of code complexity
           - Unique feature implementations

        4. **Further Investigation**: Focus on:
           - Pairs with very high similarity (>0.8)
           - Clusters with multiple similar projects
           - Outlier projects with unique approaches
        """)

st.sidebar.markdown("---")
st.sidebar.info("""
**📌 Quick Tips:**
- Use the radio buttons to navigate
- Hover over metrics for tooltips
- Expand sections for details
- Download data using dataframe controls
""")
