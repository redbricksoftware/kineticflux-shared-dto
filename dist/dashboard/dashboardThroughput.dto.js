var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
/**
 * One stacked-area bucket — success and error run counts for a fixed-width
 * time slice. `bucketStart` is the inclusive lower bound of the bucket.
 */
export class ThroughputBucketDTO {
    bucketStart;
    successCount;
    errorCount;
}
__decorate([
    ApiProperty({ description: 'Inclusive lower bound of the bucket (ISO).', example: '2026-05-09T11:00:00.000Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ThroughputBucketDTO.prototype, "bucketStart", void 0);
__decorate([
    ApiProperty({ description: 'Number of runs in this bucket whose status is SUCCEEDED.', example: 42, type: Number }),
    __metadata("design:type", Number)
], ThroughputBucketDTO.prototype, "successCount", void 0);
__decorate([
    ApiProperty({ description: 'Number of runs in this bucket whose status is FAILED or TIMED_OUT.', example: 3, type: Number }),
    __metadata("design:type", Number)
], ThroughputBucketDTO.prototype, "errorCount", void 0);
/**
 * Time-bucketed throughput series for the area-chart widget.
 */
export class DashboardThroughputDTO {
    buckets;
    bucketSizeSeconds;
}
__decorate([
    ApiProperty({ description: 'Ordered series of buckets covering the requested window.', type: () => [ThroughputBucketDTO] }),
    __metadata("design:type", Array)
], DashboardThroughputDTO.prototype, "buckets", void 0);
__decorate([
    ApiProperty({ description: 'Width of each bucket in seconds (e.g. 300 for 5-minute buckets).', example: 300, type: Number }),
    __metadata("design:type", Number)
], DashboardThroughputDTO.prototype, "bucketSizeSeconds", void 0);
