import { ApiProperty } from '@nestjs/swagger';

/**
 * One stacked-area bucket — success and error run counts for a fixed-width
 * time slice. `bucketStart` is the inclusive lower bound of the bucket.
 */
export class ThroughputBucketDTO {
  @ApiProperty({ description: 'Inclusive lower bound of the bucket (ISO).', example: '2026-05-09T11:00:00.000Z', type: String, format: 'date-time' })
  bucketStart!: string;

  @ApiProperty({ description: 'Number of runs in this bucket whose status is SUCCEEDED.', example: 42, type: Number })
  successCount!: number;

  @ApiProperty({ description: 'Number of runs in this bucket whose status is FAILED or TIMED_OUT.', example: 3, type: Number })
  errorCount!: number;
}

/**
 * Time-bucketed throughput series for the area-chart widget.
 */
export class DashboardThroughputDTO {
  @ApiProperty({ description: 'Ordered series of buckets covering the requested window.', type: () => [ThroughputBucketDTO] })
  buckets!: ThroughputBucketDTO[];

  @ApiProperty({ description: 'Width of each bucket in seconds (e.g. 300 for 5-minute buckets).', example: 300, type: Number })
  bucketSizeSeconds!: number;
}
