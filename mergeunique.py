import pandas as pd

# Input and output file paths
input_csv = r"C:\python\urlscrapping\rvtechnologies_urls.csv"
output_csv = r"C:\python\urlscrapping\rvtechnologies_urls_unique_sorted.csv"

# Read the CSV file
df = pd.read_csv(input_csv, header=None, names=['URL'])

# Normalize URLs: remove trailing slashes and .html
df['URL'] = df['URL'].str.rstrip('/')
df['URL'] = df['URL'].str.replace(r'\.html$', '', regex=True)

# Keep only unique URLs
df_unique = df.drop_duplicates(subset=['URL'])

# Sort alphabetically
df_unique_sorted = df_unique.sort_values(by='URL')

# Save to a new CSV
df_unique_sorted.to_csv(output_csv, index=False, header=False)

print(f"Processed {len(df_unique_sorted)} unique URLs. Saved to {output_csv}")