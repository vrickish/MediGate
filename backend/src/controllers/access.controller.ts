/**
 * MediGate Backend - Access Controller
 *
 * Handles data access requests from providers.
 * Validates access keys and permission masks before releasing data.
 */

import { Request, Response, NextFunction } from 'express';
import { accessKeyService } from '../services/access-key.service';
import { auditService } from '../services/audit.service';
import { fhirService } from '../services/fhir.service';
import { sendSuccess, sendError } from '../utils/response';
import { DataCategory } from '../types';

export class AccessController {
  /**
   * POST /api/access/unlock
   * Provider unlocks patient data using a smart key.
   * Validates the key and returns the permitted data categories.
   */
  async unlockData(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { keyId, providerDid, requestedCategory } = req.body;

      if (!keyId || !providerDid) {
        sendError(res, 'VALIDATION_ERROR', 'Key ID and provider DID are required');
        return;
      }

      // Validate the access key
      const key = await accessKeyService.getById(keyId);

      if (key.providerDid !== providerDid) {
        sendError(res, 'FORBIDDEN', 'This key was not issued to you');
        return;
      }

      // If a specific category is requested, validate it
      if (requestedCategory) {
        const isValid = await accessKeyService.validateAccess(
          keyId,
          requestedCategory as DataCategory
        );

        if (!isValid) {
          // Record denied access attempt
          await auditService.recordEvent({
            eventType: 'access_denied',
            actorDid: providerDid,
            targetDid: key.patientDid,
            metadata: {
              keyId,
              requestedCategory,
              reason: 'Key is invalid, expired, or lacks permission for this category',
            },
          });

          sendError(res, 'FORBIDDEN', 'Access denied. Key is invalid or lacks required permissions.');
          return;
        }
      }

      // Record successful access
      await auditService.recordEvent({
        eventType: 'access_granted',
        actorDid: providerDid,
        targetDid: key.patientDid,
        metadata: {
          keyId,
          permissionMask: key.permissionMask,
          requestedCategory: requestedCategory || 'all',
        },
      });

      sendSuccess(res, {
        patientDid: key.patientDid,
        permissionMask: key.permissionMask,
        expiresAt: key.expiresAt,
        // In production, this would include the actual encrypted data
        message: 'Access granted. Data is available for the permitted categories.',
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/access/fhir
   * Submit FHIR data for storage (patient-side).
   */
  async storeFhirData(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { patientDid, fhirBundle } = req.body;

      if (!patientDid || !fhirBundle) {
        sendError(res, 'VALIDATION_ERROR', 'Patient DID and FHIR bundle are required');
        return;
      }

      // Validate and parse the FHIR bundle
      const resources = fhirService.parseBundle(fhirBundle);

      // TODO: Encrypt and store the FHIR data in HIPAA-compliant storage
      // const encryptedData = encrypt(resources);
      // await storageService.store(patientDid, encryptedData);

      // Record audit event
      await auditService.recordEvent({
        eventType: 'data_updated',
        actorDid: patientDid,
        targetDid: patientDid,
        metadata: {
          resourceCount: resources.length,
          resourceTypes: [...new Set(resources.map((r) => r.resourceType))],
        },
      });

      sendSuccess(res, {
        message: 'FHIR data stored successfully',
        resourceCount: resources.length,
      }, 201);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/access/clinical-summary?patientDid=:did&keyId=:keyId
   * Get a clinical summary for the provider dashboard.
   */
  async getClinicalSummary(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { patientDid, keyId } = req.query;

      if (!patientDid || !keyId) {
        sendError(res, 'VALIDATION_ERROR', 'Patient DID and Key ID are required');
        return;
      }

      // Validate the key
      const key = await accessKeyService.getById(keyId as string);

      // TODO: Fetch and decrypt the patient's FHIR data from storage
      // const fhirData = await storageService.retrieve(patientDid as string);
      // const summary = fhirService.toClinicalDashboard(fhirData);

      sendSuccess(res, {
        patientDid,
        // summary, // Would contain actual clinical data
        message: 'Clinical summary endpoint - data retrieval not yet implemented',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const accessController = new AccessController();
