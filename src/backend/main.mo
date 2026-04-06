import Text "mo:core/Text";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import MixinStorage "blob-storage/Mixin";
import Runtime "mo:core/Runtime";

actor {
  include MixinStorage();

  type JobStatus = {
    #pending;
    #processing;
    #completed;
    #failed;
  };

  type Job = {
    id : Text;
    status : JobStatus;
    sourceBlobId : Text;
    targetLanguage : Text;
    resultBlobId : ?Text;
    errorMessage : ?Text;
    createdAt : Int;
    updatedAt : Int;
  };

  module Job {
    public func compare(j1 : Job, j2 : Job) : Order.Order {
      Text.compare(j1.id, j2.id);
    };
  };

  let jobs = Map.empty<Text, Job>();
  var nextJobId = 0;

  func getJobInternal(id : Text) : Job {
    switch (jobs.get(id)) {
      case (null) { Runtime.trap("Job not found") };
      case (?job) { job };
    };
  };

  func updateJobInternal(id : Text, job : Job) {
    ignore getJobInternal(id);
    jobs.add(id, job);
  };

  public shared ({ caller }) func createTranslationJob(sourceBlobId : Text, targetLanguage : Text) : async Text {
    let jobId = "job_" # nextJobId.toText();
    nextJobId += 1;

    let job : Job = {
      id = jobId;
      status = #pending;
      sourceBlobId;
      targetLanguage;
      resultBlobId = null;
      errorMessage = null;
      createdAt = Time.now();
      updatedAt = Time.now();
    };

    jobs.add(jobId, job);

    ignore startJobProcessingWorkflow(jobId);

    jobId;
  };

  public query ({ caller }) func getJob(id : Text) : async Job {
    getJobInternal(id);
  };

  public query ({ caller }) func listJobs() : async [Job] {
    jobs.values().toArray().sort();
  };

  public shared ({ caller }) func updateJobStatus(id : Text, status : JobStatus, resultBlobId : ?Text, errorMessage : ?Text) : async () {
    let job = getJobInternal(id);
    let updatedJob : Job = {
      id = job.id;
      status;
      sourceBlobId = job.sourceBlobId;
      targetLanguage = job.targetLanguage;
      resultBlobId;
      errorMessage;
      createdAt = job.createdAt;
      updatedAt = Time.now();
    };
    updateJobInternal(id, updatedJob);
  };

  func startJobProcessingWorkflow(id : Text) : async () {
    ignore updateJobStatus(id, #processing, null, null);
    ignore processTranslationJob(id);
  };

  func processTranslationJob(id : Text) : async () {
    let job = getJobInternal(id);

    // Use the original source blob as the result (simulated translation).
    // A real integration would upload a new dubbed file and store its hash here.
    let resultBlobId = job.sourceBlobId;

    ignore updateJobStatus(
      id,
      #completed,
      ?resultBlobId,
      null,
    );
  };

  public query ({ caller }) func getPendingJobs() : async [Job] {
    jobs.values().toArray().filter(func(job) { job.status == #pending or job.status == #processing });
  };

  public query ({ caller }) func getCompletedJobs() : async [Job] {
    jobs.values().toArray().filter(func(job) { job.status == #completed });
  };

  public query ({ caller }) func getFailedJobs() : async [Job] {
    jobs.values().toArray().filter(func(job) { job.status == #failed });
  };
};
