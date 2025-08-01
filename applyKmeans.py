from sklearn.cluster import KMeans

import json





def ApplyKmeans(data):
    kmeans = KMeans(n_clusters=3, random_state=42)
    kmeans.fit(data)
    clusters = {
    "centroids": kmeans.cluster_centers_.tolist(),
    "labels": kmeans.labels_.tolist()
    }
    return json.dump(clusters)
    