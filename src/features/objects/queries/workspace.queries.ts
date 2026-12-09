import { graphql } from '@/gql';

/**
 * The workspace layer, generic over `catalog_object`.
 *
 * Every one of these takes an `objectKey` rather than being tied to an entity,
 * which is why the record page works the same for a brand, a model and an
 * enquiry without a line of per-object code. That genericity is the reason
 * `catalog_object` exists in the schema at all.
 */

export const RecordNotesDocument = graphql(`
  query RecordNotes($objectKey: String!, $entityId: ID!) {
    recordNotes(objectKey: $objectKey, entityId: $entityId) {
      id
      body
      isPinned
      createdAt
      authorId
      authorName
    }
  }
`);

export const AddRecordNoteDocument = graphql(`
  mutation AddRecordNote($objectKey: String!, $entityId: ID!, $body: String!) {
    addRecordNote(objectKey: $objectKey, entityId: $entityId, body: $body) {
      id
      body
      createdAt
      authorName
    }
  }
`);

export const DeleteRecordNoteDocument = graphql(`
  mutation DeleteRecordNote($id: ID!) {
    deleteRecordNote(id: $id)
  }
`);

/**
 * The change history for one record.
 *
 * Written by the `audit_capture()` trigger rather than by application code, so
 * it records what actually happened to the table - including a change made from
 * the CLI or from psql. An entry with no `actorLabel` is exactly that: a write
 * that did not come from a signed-in request, such as the workbook import.
 */
export const AuditTrailDocument = graphql(`
  query AuditTrail($filter: AuditFilterInput) {
    auditTrail(filter: $filter) {
      id
      occurredAt
      actorId
      actorLabel
      action
      entityTable
      changedFields
      requestId
    }
  }
`);

export const RevisionsDocument = graphql(`
  query Revisions($objectKey: String!, $entityId: ID!, $limit: Int) {
    revisions(objectKey: $objectKey, entityId: $entityId, limit: $limit) {
      id
      revisionNo
      changeNote
      createdAt
      createdBy
    }
  }
`);

export const RevisionDiffDocument = graphql(`
  query RevisionDiff($objectKey: String!, $fromRevisionId: ID!, $toRevisionId: ID!) {
    revisionDiff(
      objectKey: $objectKey
      fromRevisionId: $fromRevisionId
      toRevisionId: $toRevisionId
    ) {
      field
      before
      after
    }
  }
`);

/**
 * Rolls a record back to a snapshot.
 *
 * Non-destructive: the restore itself writes a new revision, so the state being
 * replaced stays recoverable. Worth saying in the UI, because "restore" usually
 * implies losing whatever was there.
 */
export const RestoreRevisionDocument = graphql(`
  mutation RestoreRevision($objectKey: String!, $revisionId: ID!) {
    restoreRevision(objectKey: $objectKey, revisionId: $revisionId) {
      objectKey
      entityId
    }
  }
`);

export const FavouritesDocument = graphql(`
  query Favourites {
    favourites {
      id
      objectKey
      entityId
      viewId
      label
      position
      folderId
      folderName
    }
  }
`);

export const AddFavouriteDocument = graphql(`
  mutation AddFavourite($input: AddFavouriteInput!) {
    addFavourite(input: $input) {
      id
      objectKey
      entityId
      label
    }
  }
`);

export const RemoveFavouriteDocument = graphql(`
  mutation RemoveFavourite($id: ID!) {
    removeFavourite(id: $id)
  }
`);
