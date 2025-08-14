-- CreateTable
CREATE TABLE "public"."UdyamSubmission" (
    "id" SERIAL NOT NULL,
    "aadhaarNumber" VARCHAR(12) NOT NULL,
    "entrepreneurName" VARCHAR(100) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UdyamSubmission_pkey" PRIMARY KEY ("id")
);
