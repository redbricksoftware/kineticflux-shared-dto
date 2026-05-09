/**
 * One stacked-area bucket — success and error run counts for a fixed-width
 * time slice. `bucketStart` is the inclusive lower bound of the bucket.
 */
export declare class ThroughputBucketDTO {
    bucketStart: string;
    successCount: number;
    errorCount: number;
}
/**
 * Time-bucketed throughput series for the area-chart widget.
 */
export declare class DashboardThroughputDTO {
    buckets: ThroughputBucketDTO[];
    bucketSizeSeconds: number;
}
