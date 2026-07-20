const crypto = require("crypto");

class GenerationJobService {

    static jobs = new Map();

    // ==========================================
    // CREATE JOB
    // ==========================================

    static create(data) {

        const jobId = crypto.randomUUID();

        this.jobs.set(jobId, {
            id: jobId,
            createdAt: new Date(),
            ...data
        });

        return jobId;
    }

    // ==========================================
    // GET JOB
    // ==========================================

    static get(jobId) {

        return this.jobs.get(jobId);

    }

    // ==========================================
    // DELETE JOB
    // ==========================================

    static remove(jobId) {

        this.jobs.delete(jobId);

    }

    // ==========================================
    // EXISTS
    // ==========================================

    static exists(jobId) {

        return this.jobs.has(jobId);

    }

    // ==========================================
    // LIST (Future use)
    // ==========================================

    static all() {

        return Array.from(this.jobs.values());

    }

}

module.exports = GenerationJobService;