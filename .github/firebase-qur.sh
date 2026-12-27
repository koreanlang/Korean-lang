#!/bin/bash
# Bir dəfəlik quraşdırma (Google Cloud Shell-də): GitHub-a yalnız dilcate.web.app saytını yükləmək icazəsi verir.
# Şifrə və ya açar yaradılmır. İcazə yalnız bu reponun main budağına aiddir.
# Ləğv etmək: gcloud iam service-accounts delete github-sayt@dilcate-57cda.iam.gserviceaccount.com
set -euo pipefail
P=dilcate-57cda; REPO=koreanlang/Korean-lang; SA=github-sayt@$P.iam.gserviceaccount.com
N=$(gcloud projects describe $P --format='value(projectNumber)')
gcloud services enable iam.googleapis.com iamcredentials.googleapis.com sts.googleapis.com firebasehosting.googleapis.com --project $P
gcloud iam service-accounts describe $SA --project $P >/dev/null 2>&1 || gcloud iam service-accounts create github-sayt --display-name 'GitHub: sayti yuklemek' --project $P
for i in 1 2 3 4 5 6; do gcloud projects add-iam-policy-binding $P --member serviceAccount:$SA --role roles/firebasehosting.admin --condition=None --quiet >/dev/null && break; sleep 5; done
gcloud iam workload-identity-pools describe github --location global --project $P >/dev/null 2>&1 || gcloud iam workload-identity-pools create github --location global --project $P
gcloud iam workload-identity-pools providers describe korean-lang --workload-identity-pool github --location global --project $P >/dev/null 2>&1 || \
  gcloud iam workload-identity-pools providers create-oidc korean-lang --workload-identity-pool github --location global --project $P \
    --issuer-uri https://token.actions.githubusercontent.com \
    --attribute-mapping 'google.subject=assertion.sub,attribute.repository=assertion.repository' \
    --attribute-condition "assertion.repository=='$REPO' && assertion.ref=='refs/heads/main'"
gcloud iam service-accounts add-iam-policy-binding $SA --project $P --role roles/iam.workloadIdentityUser \
  --member "principalSet://iam.googleapis.com/projects/$N/locations/global/workloadIdentityPools/github/attribute.repository/$REPO" --quiet >/dev/null
echo "HAZIRDIR $N"
