import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";

actor {
  let submissions = Map.empty<Principal, ContactSubmission>();

  type FullName = {
    first : Text;
    last : Text;
  };

  type ServiceType = {
    #generalInquiry;
    #supportRequest;
    #feedback;
    #other;
  };

  type ContactSubmission = {
    id : Principal;
    timestamp : Time.Time;
    name : FullName;
    email : Text;
    serviceType : ServiceType;
    message : Text;
  };

  module ContactSubmission {
    public func compareByEmail(submission1 : ContactSubmission, submission2 : ContactSubmission) : Order.Order {
      Text.compare(submission1.email, submission2.email);
    };
  };

  let adminUser : Principal = Principal.fromText("2vxsx-fae");

  public shared ({ caller }) func submitContactForm(first : Text, last : Text, email : Text, serviceType : ServiceType, message : Text) : async () {
    let id = Principal.fromText(email);
    let submission : ContactSubmission = {
      id;
      timestamp = Time.now();
      name = {
        first;
        last;
      };
      email;
      serviceType;
      message;
    };
    submissions.add(id, submission);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    if (caller != adminUser) {
      Runtime.trap("Not authorized. ");
    };
    submissions.values().toArray().sort(ContactSubmission.compareByEmail);
  };
};
