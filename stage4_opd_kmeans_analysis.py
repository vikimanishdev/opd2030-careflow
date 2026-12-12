import os
import sys
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler


def analyze_opd_consultations(
    csv_path: str,
    output_chart: str = "stage4_indian_opd_kmeans_v2.png",
) -> pd.DataFrame:
    if not os.path.exists(csv_path):
        raise FileNotFoundError(
            f"Could not find '{csv_path}'. Check the file path and try again."
        )

    df = pd.read_csv(csv_path)

    # Validate required input columns
    required_cols = {
        "visit_id",
        "history_rework_mins",
        "clinical_exam_mins",
        "rx_scan_handoff_mins",
        "senior_flag",
    }
    missing = required_cols - set(df.columns)
    if missing:
        raise ValueError(f"CSV is missing required columns: {missing}")

    # Compute derived columns if not already present in the input CSV
    if "non_clinical_friction_mins" not in df.columns:
        df["non_clinical_friction_mins"] = (
            df["history_rework_mins"] + df["rx_scan_handoff_mins"]
        )
    if "total_cabin_mins" not in df.columns:
        df["total_cabin_mins"] = (
            df["clinical_exam_mins"] + df["non_clinical_friction_mins"]
        )
    if "friction_share_pct" not in df.columns:
        df["friction_share_pct"] = (
            df["non_clinical_friction_mins"] / df["total_cabin_mins"]
        ) * 100

    # 1. K-Means Clustering (k=3)
    features = ["history_rework_mins", "clinical_exam_mins", "rx_scan_handoff_mins"]
    X_scaled = StandardScaler().fit_transform(df[features])

    kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
    df["cluster_raw"] = kmeans.fit_predict(X_scaled)

    # Sort cluster labels consistently by average non-clinical friction
    cluster_order = (
        df.groupby("cluster_raw")["non_clinical_friction_mins"]
        .mean()
        .sort_values()
        .index.tolist()
    )
    label_map = {
        cluster_order[0]: "Quick Follow-up",
        cluster_order[1]: "Standard Consult",
        cluster_order[2]: "High-Friction Senior/Complex",
    }
    df["cluster_profile"] = df["cluster_raw"].map(label_map)
    df.drop(columns=["cluster_raw"], inplace=True)

    # 2. Process Mining & Cluster Summary
    print(f"=== OVERALL PROCESS MINING SUMMARY (n={len(df):,} Visits) ===")
    print(
        df[
            [
                "history_rework_mins",
                "clinical_exam_mins",
                "rx_scan_handoff_mins",
                "non_clinical_friction_mins",
                "total_cabin_mins",
                "friction_share_pct",
            ]
        ]
        .agg(["mean", "median", "min", "max", "std"])
        .round(2)
    )

    print("\n=== K-MEANS CLUSTER SUMMARY ===")
    order = ["Quick Follow-up", "Standard Consult", "High-Friction Senior/Complex"]
    cluster_summary = (
        df.groupby("cluster_profile")
        .agg(
            visits=("visit_id", "count"),
            share_pct=("visit_id", lambda x: round(len(x) / len(df) * 100, 1)),
            avg_exam=("clinical_exam_mins", "mean"),
            avg_rework=("history_rework_mins", "mean"),
            avg_handoff=("rx_scan_handoff_mins", "mean"),
            avg_friction=("non_clinical_friction_mins", "mean"),
            avg_total=("total_cabin_mins", "mean"),
            senior_pct=("senior_flag", lambda x: round(x.mean() * 100, 1)),
        )
        .round(2)
        .loc[order]
    )
    print(cluster_summary)

    # 3. Capacity & Unit Economics Math (500 OPD/day, 300 days/yr, ₹600 consult)
    target_history, target_rx_handoff = 0.50, 1.80
    target_friction = target_history + target_rx_handoff
    baseline_friction = df["non_clinical_friction_mins"].mean()
    baseline_total = df["total_cabin_mins"].mean()
    mins_saved = baseline_friction - target_friction
    daily_hours_saved = (mins_saved * 500) / 60
    conservative_annual_rev = 35 * 600 * 300

    print("\n=== CAPACITY & UNIT ECONOMICS VERIFICATION ===")
    print(
        f"Baseline Cabin Time: {baseline_total:.2f}m | "
        f"OPD 2030 Target: {baseline_total - mins_saved:.2f}m (Saved: {mins_saved:.2f}m/visit)"
    )
    print(f"Combined Doctor + Nurse Hours Freed (500 visits/day): {daily_hours_saved:.1f} hrs/day")
    print(
        f"Conservative Revenue (35 extra visits/day × ₹600 × 300 days): "
        f"₹{conservative_annual_rev:,.0f} (₹{conservative_annual_rev/1e5:.1f} Lakh/year)"
    )

    # 4. Generate 2-Panel Slide Chart
    TEAL_DARK, TEAL_MAIN, TEAL_LIGHT = "#00525A", "#006972", "#80CBC4"
    CORAL, AMBER, SLATE_DARK, BG_COLOR = "#D94E34", "#D97706", "#1E293B", "#F8FAFC"

    plt.rcParams["font.family"] = "sans-serif"
    fig, (ax1, ax2) = plt.subplots(
        1, 2, figsize=(14.4, 6.2), dpi=300, gridspec_kw={"width_ratios": [1.22, 1]}
    )
    fig.patch.set_facecolor(BG_COLOR)

    # Panel A: K-Means Scatter
    ax1.set_facecolor("#FFFFFF")
    cluster_styles = {
        "Quick Follow-up": {
            "color": TEAL_LIGHT,
            "edge": TEAL_MAIN,
            "label": f"Quick Follow-up ({cluster_summary.loc['Quick Follow-up', 'share_pct']}%)",
        },
        "Standard Consult": {
            "color": TEAL_MAIN,
            "edge": TEAL_DARK,
            "label": f"Standard Consult ({cluster_summary.loc['Standard Consult', 'share_pct']}%)",
        },
        "High-Friction Senior/Complex": {
            "color": CORAL,
            "edge": "#9A2B16",
            "label": (
                f"High-Friction Senior/Complex "
                f"({cluster_summary.loc['High-Friction Senior/Complex', 'share_pct']}% | "
                f"{cluster_summary.loc['High-Friction Senior/Complex', 'senior_pct']:.0f}% Senior)"
            ),
        },
    }

    for profile, style in cluster_styles.items():
        sub = df[df["cluster_profile"] == profile]
        ax1.scatter(
            sub["clinical_exam_mins"],
            sub["non_clinical_friction_mins"],
            c=style["color"],
            edgecolors=style["edge"],
            linewidths=0.5,
            alpha=0.72,
            s=36,
            label=style["label"],
        )
        ax1.scatter(
            sub["clinical_exam_mins"].mean(),
            sub["non_clinical_friction_mins"].mean(),
            c="#FFFFFF",
            edgecolors=SLATE_DARK,
            s=165,
            marker="D",
            linewidths=2,
            zorder=5,
        )

    ax1.axhline(target_friction, color=TEAL_DARK, linestyle="--", linewidth=1.6, zorder=4)
    ax1.text(
        6.75,
        1.55,
        f"OPD 2030 Target Friction: ~{target_friction:.1f}m\n(Glance Brief + Pad + 1-Tap Snap & HITL)",
        ha="right",
        va="center",
        color=TEAL_DARK,
        fontsize=8.6,
        fontweight="bold",
        bbox=dict(boxstyle="round,pad=0.3", facecolor="#E6F4F5", edgecolor=TEAL_MAIN, alpha=0.96),
    )

    hb = df[df["cluster_profile"] == "High-Friction Senior/Complex"]
    ax1.annotate(
        f"Senior Bottleneck Centroid\n{hb['non_clinical_friction_mins'].mean():.1f}m non-clinical friction ({hb['friction_share_pct'].mean():.0f}% of visit)",
        xy=(hb["clinical_exam_mins"].mean(), hb["non_clinical_friction_mins"].mean()),
        xytext=(1.45, 8.2),
        fontsize=8.7,
        fontweight="bold",
        color="#9A2B16",
        arrowprops=dict(arrowstyle="->", color=CORAL, lw=1.6, connectionstyle="arc3,rad=-0.12"),
        bbox=dict(boxstyle="round,pad=0.32", facecolor="#FDEDEA", edgecolor=CORAL, alpha=0.96),
    )

    ax1.set_title(
        "A. K-Means (k=3): Clinical Exam vs. Paper & Handoff Friction",
        fontsize=12.0,
        fontweight="bold",
        color=TEAL_DARK,
        pad=10,
        loc="left",
    )
    ax1.set_xlabel("Direct Clinical Exam Time (minutes)", fontsize=10.2, fontweight="bold", color=SLATE_DARK)
    ax1.set_ylabel(
        "Non-Clinical Friction: Rework + Scan + Verbal Handoff (mins)",
        fontsize=10.0,
        fontweight="bold",
        color=SLATE_DARK,
    )
    ax1.set_xlim(1.3, 6.9)
    ax1.set_ylim(0.8, 12.2)
    ax1.grid(True, linestyle=":", alpha=0.5, color="#CBD5E1")
    ax1.spines["top"].set_visible(False)
    ax1.spines["right"].set_visible(False)
    ax1.legend(loc="upper left", frameon=True, facecolor="#FFFFFF", edgecolor="#CBD5E1", fontsize=8.4)

    # Panel B: Process Mining Stacked Bar
    ax2.set_facecolor("#FFFFFF")
    summary = (
        df.groupby("cluster_profile")[["clinical_exam_mins", "history_rework_mins", "rx_scan_handoff_mins"]]
        .mean()
        .loc[order]
    )
    overall_row = pd.DataFrame(
        {
            "clinical_exam_mins": [df["clinical_exam_mins"].mean()],
            "history_rework_mins": [df["history_rework_mins"].mean()],
            "rx_scan_handoff_mins": [df["rx_scan_handoff_mins"].mean()],
        },
        index=["Overall Avg\n(As-Is)"],
    )
    target_row = pd.DataFrame(
        {
            "clinical_exam_mins": [df["clinical_exam_mins"].mean()],
            "history_rework_mins": [target_history],
            "rx_scan_handoff_mins": [target_rx_handoff],
        },
        index=["OPD 2030\n(To-Be)"],
    )

    plot_df = pd.concat([summary, overall_row, target_row])
    labels = [
        "Quick\nFollow-up",
        "Standard\nConsult",
        "High-Friction\nSenior/Complex",
        "Overall Avg\n(As-Is)",
        "OPD 2030\n(To-Be)",
    ]
    y_pos = np.arange(len(labels))

    ax2.barh(y_pos, plot_df["clinical_exam_mins"], height=0.54, color=TEAL_MAIN)
    ax2.barh(
        y_pos,
        plot_df["history_rework_mins"],
        left=plot_df["clinical_exam_mins"],
        height=0.54,
        color=[AMBER, AMBER, AMBER, AMBER, "#94A3B8"],
    )
    ax2.barh(
        y_pos,
        plot_df["rx_scan_handoff_mins"],
        left=plot_df["clinical_exam_mins"] + plot_df["history_rework_mins"],
        height=0.54,
        color=[CORAL, CORAL, CORAL, CORAL, TEAL_DARK],
    )
    ax2.axhline(2.5, color="#CBD5E1", linestyle="--", linewidth=1.2)

    for idx, (ex, hr, rx) in enumerate(
        zip(
            plot_df["clinical_exam_mins"],
            plot_df["history_rework_mins"],
            plot_df["rx_scan_handoff_mins"],
        )
    ):
        total = ex + hr + rx
        friction_pct = ((hr + rx) / total) * 100
        if rx >= 1.7:
            ax2.text(
                ex + hr + rx / 2,
                idx,
                f"{rx:.1f}m",
                va="center",
                ha="center",
                color="white",
                fontsize=8.3,
                fontweight="bold",
            )
        if idx == 4:
            ax2.text(
                total + 0.3,
                idx,
                f"{total:.1f}m (-{baseline_total - total:.1f}m saved!)",
                va="center",
                ha="left",
                color=TEAL_DARK,
                fontsize=9.0,
                fontweight="bold",
            )
        else:
            ax2.text(
                total + 0.3,
                idx,
                f"{total:.1f}m ({friction_pct:.0f}% friction)",
                va="center",
                ha="left",
                color=SLATE_DARK,
                fontsize=8.6,
                fontweight="bold",
            )

    ax2.set_yticks(y_pos)
    ax2.set_yticklabels(labels, fontsize=9.3, fontweight="bold", color=SLATE_DARK)
    ax2.invert_yaxis()
    ax2.set_xlim(0, 21.5)
    ax2.set_xlabel("Average Cabin Cycle Time: Doctor + Nurse (minutes)", fontsize=10.0, fontweight="bold", color=SLATE_DARK)
    ax2.set_title(
        "B. Process Mining: Cabin Time Breakdown (As-Is vs. To-Be)",
        fontsize=12.0,
        fontweight="bold",
        color=TEAL_DARK,
        pad=28,
        loc="left",
    )
    ax2.grid(True, axis="x", linestyle=":", alpha=0.5, color="#CBD5E1")
    ax2.spines["top"].set_visible(False)
    ax2.spines["right"].set_visible(False)

    handles = [
        mpatches.Patch(color=TEAL_MAIN, label="Clinical Exam (Untouched)"),
        mpatches.Patch(color=AMBER, label="File/History Rework"),
        mpatches.Patch(color=CORAL, label="Pad + Scan + Verbal Handoff"),
        mpatches.Patch(color=TEAL_DARK, label="Pad + 1-Tap Snap & HITL"),
    ]
    ax2.legend(
        handles=handles,
        loc="upper left",
        bbox_to_anchor=(-0.02, 1.09),
        frameon=False,
        fontsize=7.9,
        ncol=2,
        columnspacing=1.0,
        handletextpad=0.4,
    )

    fig.suptitle(
        f"Stage 4 Analytics Proof (Tier-1 Indian OPD): Paper Chase, Nurse Scan & Handoff Bottlenecks (n = {len(df):,} Visits)",
        fontsize=13.8,
        fontweight="bold",
        color=SLATE_DARK,
        y=0.98,
    )
    plt.tight_layout(rect=[0, 0.01, 1, 0.93])
    plt.savefig(output_chart, dpi=300, facecolor=BG_COLOR)
    plt.show()
    print(f"\nChart saved successfully: {output_chart}")
    return df


if __name__ == "__main__":
    # Option 1: Pass CSV path via command line -> python stage4_opd_kmeans_analysis.py opd_ehr_consultations_indian_v2.csv
    if len(sys.argv) > 1 and sys.argv[1].endswith(".csv"):
        csv_file = sys.argv[1]
    elif os.path.exists("opd_ehr_consultations_indian_v2.csv"):
        csv_file = "opd_ehr_consultations_indian_v2.csv"
    else:
        csv_file = "/content/drive/MyDrive/opd_ehr_consultations_indian_v2.csv"
        if not os.path.exists(csv_file) and "google.colab" in sys.modules:
            from google.colab import files
            print("File not found locally — select your CSV file to upload:")
            uploaded = files.upload()
            csv_file = next(iter(uploaded.keys()))

    analyze_opd_consultations(csv_file)
