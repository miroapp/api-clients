import fetch, {Response, RequestInit} from 'node-fetch'
import {version} from '../package.json'
import FormData = require('form-data')

import {GetAiInteractionLogsResponse} from '../model/getAiInteractionLogsResponse'

import {AccessibilityCheckError} from '../model/accessibilityCheckError'
import {BoardAccessibilityCheck} from '../model/boardAccessibilityCheck'

import {AppCardCreateRequest} from '../model/appCardCreateRequest'
import {AppCardItem} from '../model/appCardItem'
import {AppCardUpdateRequest} from '../model/appCardUpdateRequest'

import {GetMetrics200ResponseInner} from '../model/getMetrics200ResponseInner'
import {GetMetrics404Response} from '../model/getMetrics404Response'
import {GetMetricsTotal200Response} from '../model/getMetricsTotal200Response'
import {GetMetricsTotal404Response} from '../model/getMetricsTotal404Response'

import {AuditPage} from '../model/auditPage'

import {BoardDataClassificationLabel} from '../model/boardDataClassificationLabel'
import {DataClassificationLabelId} from '../model/dataClassificationLabelId'

import {DataClassificationOrganizationSettings} from '../model/dataClassificationOrganizationSettings'

import {DataClassificationTeamSettings} from '../model/dataClassificationTeamSettings'
import {UpdateBoardsDataClassificationLabel} from '../model/updateBoardsDataClassificationLabel'
import {UpdateBoardsDataClassificationLabelRequest} from '../model/updateBoardsDataClassificationLabelRequest'
import {UpdateTeamSettingsRequest} from '../model/updateTeamSettingsRequest'

import {GetBoardItemContentLogsResponse} from '../model/getBoardItemContentLogsResponse'

import {BoardExportJobId} from '../model/boardExportJobId'
import {BoardExportJobStatus} from '../model/boardExportJobStatus'
import {BoardExportJobTasksList} from '../model/boardExportJobTasksList'
import {BoardExportJobsList} from '../model/boardExportJobsList'
import {BoardExportResult} from '../model/boardExportResult'
import {BoardExportTaskExportLink} from '../model/boardExportTaskExportLink'
import {CreateBoardExportRequest} from '../model/createBoardExportRequest'
import {EnterpriseUpdateBoardExportJob200Response} from '../model/enterpriseUpdateBoardExportJob200Response'
import {EnterpriseUpdateBoardExportJobRequest} from '../model/enterpriseUpdateBoardExportJobRequest'

import {BoardMemberChanges} from '../model/boardMemberChanges'
import {BoardMemberWithLinks} from '../model/boardMemberWithLinks'
import {BoardMembersInvite} from '../model/boardMembersInvite'
import {BoardMembersPagedResponse} from '../model/boardMembersPagedResponse'
import {InvitationResult} from '../model/invitationResult'

import {BoardChanges} from '../model/boardChanges'
import {BoardWithLinks} from '../model/boardWithLinks'
import {BoardWithLinksAndLastOpened} from '../model/boardWithLinksAndLastOpened'
import {BoardWithLinksAndWithoutProject} from '../model/boardWithLinksAndWithoutProject'
import {BoardsPagedResponse} from '../model/boardsPagedResponse'
import {CopyBoardChanges} from '../model/copyBoardChanges'

import {BulkOperationError} from '../model/bulkOperationError'
import {ItemCreate} from '../model/itemCreate'
import {Items} from '../model/items'

import {CardCreateRequest} from '../model/cardCreateRequest'
import {CardItem} from '../model/cardItem'
import {CardUpdateRequest} from '../model/cardUpdateRequest'

import {CodeWidgetCreateRequest} from '../model/codeWidgetCreateRequest'
import {CodeWidgetCursorPaged} from '../model/codeWidgetCursorPaged'
import {CodeWidgetItem} from '../model/codeWidgetItem'
import {CodeWidgetUpdateRequest} from '../model/codeWidgetUpdateRequest'
import {CreateFrameItem400Response} from '../model/createFrameItem400Response'
import {PositionChange} from '../model/positionChange'

import {ConnectorChangesData} from '../model/connectorChangesData'
import {ConnectorCreationData} from '../model/connectorCreationData'
import {ConnectorWithLinks} from '../model/connectorWithLinks'
import {ConnectorsCursorPaged} from '../model/connectorsCursorPaged'

import {ResourceType} from '../model/resourceType'
import {ResourceTypeListResponse} from '../model/resourceTypeListResponse'
import {SchemaListResponse} from '../model/schemaListResponse'
import {SchemaResource} from '../model/schemaResource'
import {ServiceProviderConfigResponse} from '../model/serviceProviderConfigResponse'

import {DocFormatCreateRequest} from '../model/docFormatCreateRequest'
import {DocFormatItem} from '../model/docFormatItem'

import {DocumentCreateRequest} from '../model/documentCreateRequest'
import {DocumentItem} from '../model/documentItem'
import {DocumentUpdateRequest} from '../model/documentUpdateRequest'

import {CreateDocumentItemUsingFileFromDeviceRequestData} from '../model/createDocumentItemUsingFileFromDeviceRequestData'
import {UploadFileFromDeviceData} from '../model/uploadFileFromDeviceData'

import {EmbedCreateRequest} from '../model/embedCreateRequest'
import {EmbedItem} from '../model/embedItem'
import {EmbedUpdateRequest} from '../model/embedUpdateRequest'

import {GenericItem} from '../model/genericItem'
import {GenericItemCursorPaged} from '../model/genericItemCursorPaged'
import {ShapeCreateRequest} from '../model/shapeCreateRequest'
import {ShapeItem} from '../model/shapeItem'
import {ShapeUpdateRequest} from '../model/shapeUpdateRequest'

import {FrameCreateRequest} from '../model/frameCreateRequest'
import {FrameItem} from '../model/frameItem'
import {FrameUpdateRequest} from '../model/frameUpdateRequest'
import {UpdateFrameItem409Response} from '../model/updateFrameItem409Response'

import {CreateGroupResource} from '../model/createGroupResource'
import {GroupListResponse} from '../model/groupListResponse'
import {GroupResource} from '../model/groupResource'
import {PatchGroupResource} from '../model/patchGroupResource'

import {GetAllGroups200Response} from '../model/getAllGroups200Response'
import {GetAllGroups400Response} from '../model/getAllGroups400Response'
import {GetAllGroups404Response} from '../model/getAllGroups404Response'
import {GetAllGroups429Response} from '../model/getAllGroups429Response'
import {GetItemsByGroupId200Response} from '../model/getItemsByGroupId200Response'
import {Group} from '../model/group'
import {GroupResponseShort} from '../model/groupResponseShort'
import {UnGroup400Response} from '../model/unGroup400Response'
import {UnGroup404Response} from '../model/unGroup404Response'
import {UnGroup429Response} from '../model/unGroup429Response'

import {ImageCreateRequest} from '../model/imageCreateRequest'
import {ImageItem} from '../model/imageItem'
import {ImageUpdateRequest} from '../model/imageUpdateRequest'

import {GenericItemUpdate} from '../model/genericItemUpdate'

import {CaseRequest} from '../model/caseRequest'
import {CaseResponse} from '../model/caseResponse'
import {LegalHoldRequest} from '../model/legalHoldRequest'
import {LegalHoldResponse} from '../model/legalHoldResponse'
import {PaginatedCaseExportJobsResponse} from '../model/paginatedCaseExportJobsResponse'
import {PaginatedCaseResponse} from '../model/paginatedCaseResponse'
import {PaginatedLegalHoldContentItemsResponse} from '../model/paginatedLegalHoldContentItemsResponse'
import {PaginatedLegalHoldResponse} from '../model/paginatedLegalHoldResponse'

import {MindmapCreateRequest} from '../model/mindmapCreateRequest'
import {MindmapCursorPaged} from '../model/mindmapCursorPaged'
import {MindmapItem} from '../model/mindmapItem'

import {AccessTokenResponse} from '../model/accessTokenResponse'
import {ErrorResponse} from '../model/errorResponse'
import {RevokeTokenRequest} from '../model/revokeTokenRequest'
import {TokenContext} from '../model/tokenContext'

import {OEmbedData} from '../model/oEmbedData'

import {EnterpriseGetOrganizationMembers200Response} from '../model/enterpriseGetOrganizationMembers200Response'
import {OrganizationMember} from '../model/organizationMember'

import {Organization} from '../model/organization'

import {AddProjectMemberRequest} from '../model/addProjectMemberRequest'
import {Error400} from '../model/error400'
import {Error401} from '../model/error401'
import {Error403} from '../model/error403'
import {Error404} from '../model/error404'
import {Error409} from '../model/error409'
import {Error429} from '../model/error429'
import {ProjectMember} from '../model/projectMember'
import {ProjectMemberPage} from '../model/projectMemberPage'
import {UpdateProjectMemberRequest} from '../model/updateProjectMemberRequest'

import {ProjectSettings} from '../model/projectSettings'
import {UpdateProjectSettingsRequest} from '../model/updateProjectSettingsRequest'

import {CreateProjectRequest} from '../model/createProjectRequest'
import {Project} from '../model/project'
import {ProjectPage} from '../model/projectPage'
import {UpdateProjectRequest} from '../model/updateProjectRequest'

import {BoardUserGroup} from '../model/boardUserGroup'
import {BoardUserGroupsPage} from '../model/boardUserGroupsPage'
import {CreateBoardUserGroupsRequest} from '../model/createBoardUserGroupsRequest'

import {CreateProjectUserGroupsRequest} from '../model/createProjectUserGroupsRequest'
import {ProjectUserGroup} from '../model/projectUserGroup'
import {ProjectUserGroupsPage} from '../model/projectUserGroupsPage'

import {StickyNoteCreateRequest} from '../model/stickyNoteCreateRequest'
import {StickyNoteItem} from '../model/stickyNoteItem'
import {StickyNoteUpdateRequest} from '../model/stickyNoteUpdateRequest'

import {GetTagsFromItem400Response} from '../model/getTagsFromItem400Response'
import {GetTagsResponse} from '../model/getTagsResponse'
import {ItemPagedResponse} from '../model/itemPagedResponse'
import {TagCreateRequest} from '../model/tagCreateRequest'
import {TagUpdateRequest} from '../model/tagUpdateRequest'
import {TagWithLinks} from '../model/tagWithLinks'
import {TagsPagedResponse} from '../model/tagsPagedResponse'

import {TeamMember} from '../model/teamMember'
import {TeamMemberChanges} from '../model/teamMemberChanges'
import {TeamMemberInvite} from '../model/teamMemberInvite'
import {TeamMembersPage} from '../model/teamMembersPage'

import {TeamSettings} from '../model/teamSettings'
import {TeamSettingsChanges} from '../model/teamSettingsChanges'

import {CreateTeamGroupRequest} from '../model/createTeamGroupRequest'
import {TeamGroup} from '../model/teamGroup'
import {TeamGroupsPage} from '../model/teamGroupsPage'

import {CreateTeamRequest} from '../model/createTeamRequest'
import {Team} from '../model/team'
import {TeamChanges} from '../model/teamChanges'
import {TeamsPage} from '../model/teamsPage'

import {TextCreateRequest} from '../model/textCreateRequest'
import {TextItem} from '../model/textItem'
import {TextUpdateRequest} from '../model/textUpdateRequest'

import {CreateUserResource} from '../model/createUserResource'
import {PatchUserResource} from '../model/patchUserResource'
import {UserListResponse} from '../model/userListResponse'
import {UserResource} from '../model/userResource'

import {CreateGroupMemberRequest} from '../model/createGroupMemberRequest'
import {GroupMember} from '../model/groupMember'
import {GroupMembersPage} from '../model/groupMembersPage'
import {UpdateUserGroupMembersRequest} from '../model/updateUserGroupMembersRequest'
import {UpdateUserGroupMembersResultInner} from '../model/updateUserGroupMembersResultInner'

import {GroupTeam} from '../model/groupTeam'
import {GroupTeamsPage} from '../model/groupTeamsPage'

import {CreateGroupRequest} from '../model/createGroupRequest'
import {GroupsPage} from '../model/groupsPage'
import {UpdateGroupRequest} from '../model/updateGroupRequest'

import {ObjectSerializer, RequestFile} from '../model/models'

let defaultBasePath = 'https://api.miro.com'

export type Logger = (...thing: any) => void

export class MiroApi {
  accessToken: string | (() => Promise<string>)
  basePath: string
  logger?: Logger
  httpTimeout?: number

  constructor(
    accessToken: string | (() => Promise<string>),
    basePath: string = defaultBasePath,
    logger?: Logger,
    httpTimeout?: number,
  ) {
    this.accessToken = accessToken
    this.basePath = basePath
    this.logger = logger
    this.httpTimeout = httpTimeout
  }

  /**
   * Retrieves AI interaction logs for your organization. AI interaction logs capture user interactions with AI features in Miro: the prompt received from the user, the response returned to them, and the model and tool calls made in between. You can retrieve results for a specific time period, and filter them by session, actor, affected object, or event type. Results are paginated: when more logs match than the page holds, the response carries a <code>cursor</code> you pass to the next request. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>aiinteractionlogs:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>.</p>
   * @summary Get AI interaction logs (Beta)
   * @param orgId Unique identifier of the organization.
   * @param from Start date and time of the time range used to filter AI interaction logs. Only interactions that were stored within the specified &lt;code&gt;from&lt;/code&gt; - &lt;code&gt;to&lt;/code&gt; time range are returned. The range must cover a period of at most 1 month. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)). Milliseconds are optional.
   * @param to End date and time of the time range used to filter AI interaction logs. Only interactions that were stored within the specified &lt;code&gt;from&lt;/code&gt; - &lt;code&gt;to&lt;/code&gt; time range are returned. The range must cover a period of at most 1 month. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)). Milliseconds are optional.
   * @param sessionIds Filters AI interaction logs using a list of session IDs. A session groups the events of one conversation, so filtering by session ID returns every event of that conversation. You can obtain session IDs from the response of this endpoint (the &lt;code&gt;session.id&lt;/code&gt; field).
   * @param actorIds Filters AI interaction logs using a list of actor IDs. An actor is the user, or the Miro agent acting on a user\&#39;s behalf, that produced the interaction. Interactions that Miro performed automatically, with no user behind them, have the actor ID &lt;code&gt;miro-automation&lt;/code&gt;. You can obtain actor IDs from the response of this endpoint (the &lt;code&gt;actor.id&lt;/code&gt; field).
   * @param actorEmails Filters AI interaction logs using a list of actor emails. Only interactions associated with the provided emails are included in the response.
   * @param objectIds List of object IDs used to retrieve AI interaction logs.  Currently, supported object types include board IDs and organization IDs.  You can obtain object IDs from the response of this endpoint (the &lt;code&gt;object.id&lt;/code&gt; field),  from other Platform API endpoints (for example, [Get boards API](https://developers.miro.com/reference/get-boards)),  or from Miro UI URLs (board ID and organization ID from the URLs).
   * @param eventTypes Filters AI interaction logs using a list of event types. Each event records one step of an interaction, so filtering by event type narrows the response to those steps.
   * @param cursor A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, set the cursor parameter equal to the cursor value you received in the response of the previous request.
   * @param limit The maximum number of results to return per call. If the number of logs in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   * @param sorting Sort order in which you want to view the result set based on the interaction date. To sort by an ascending date, specify &#x60;asc&#x60;. To sort by a descending date, specify &#x60;desc&#x60;.
   */
  async enterpriseGetAiInteractionLogs(
    orgId: string,
    from: Date,
    to: Date,
    query?: {
      sessionIds?: Array<string>

      actorIds?: Array<string>

      actorEmails?: Array<string>

      objectIds?: Array<string>

      eventTypes?: Array<
        | 'input'
        | 'output'
        | 'tool_invocation_request'
        | 'tool_invocation_response'
        | 'model_invocation_request'
        | 'model_invocation_response'
      >

      cursor?: string

      limit?: number

      sorting?: 'asc' | 'desc'
    },
  ): Promise<{response: Response; body: GetAiInteractionLogsResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/ai-interaction-logs'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetAiInteractionLogs.')
    }

    if (query?.sessionIds !== undefined) {
      localVarQueryParameters.append('session_ids', ObjectSerializer.serialize(query?.sessionIds, 'Array<string>'))
    }

    if (query?.actorIds !== undefined) {
      localVarQueryParameters.append('actor_ids', ObjectSerializer.serialize(query?.actorIds, 'Array<string>'))
    }

    if (query?.actorEmails !== undefined) {
      localVarQueryParameters.append('actor_emails', ObjectSerializer.serialize(query?.actorEmails, 'Array<string>'))
    }

    if (query?.objectIds !== undefined) {
      localVarQueryParameters.append('object_ids', ObjectSerializer.serialize(query?.objectIds, 'Array<string>'))
    }

    if (query?.eventTypes !== undefined) {
      localVarQueryParameters.append(
        'event_types',
        ObjectSerializer.serialize(
          query?.eventTypes,
          "Array<'input' | 'output' | 'tool_invocation_request' | 'tool_invocation_response' | 'model_invocation_request' | 'model_invocation_response'>",
        ),
      )
    }

    // verify required parameter 'from' is not null or undefined
    if (from === null || from === undefined) {
      throw new Error('Required parameter from was null or undefined when calling enterpriseGetAiInteractionLogs.')
    }

    if (from !== undefined) {
      localVarQueryParameters.append('from', ObjectSerializer.serialize(from, 'Date'))
    }

    // verify required parameter 'to' is not null or undefined
    if (to === null || to === undefined) {
      throw new Error('Required parameter to was null or undefined when calling enterpriseGetAiInteractionLogs.')
    }

    if (to !== undefined) {
      localVarQueryParameters.append('to', ObjectSerializer.serialize(to, 'Date'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.sorting !== undefined) {
      localVarQueryParameters.append('sorting', ObjectSerializer.serialize(query?.sorting, "'asc' | 'desc'"))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetAiInteractionLogsResponse')

    return {response, body}
  }

  /**
   * Checks the items on a board for accessibility issues: missing titles on frames, grids, code blocks and kanbans, and missing alt text on images. Checks up to 5,000 items; if the board has more, `truncated` is `true` and the results are incomplete.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Check a board for accessibility issues
   * @param boardId Unique identifier (ID) of the board that you want to check.
   */
  async getBoardAccessibilityCheck(boardId: string): Promise<{response: Response; body: BoardAccessibilityCheck}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/accessibility-check'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getBoardAccessibilityCheck.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardAccessibilityCheck')

    return {response, body}
  }

  /**
   * Adds an app card item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create app card item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param appCardCreateRequest
   */
  async createAppCardItem(
    boardId: string,
    appCardCreateRequest: AppCardCreateRequest,
  ): Promise<{response: Response; body: AppCardItem}> {
    const localVarPath = '/v2/boards/{board_id}/app_cards'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createAppCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(appCardCreateRequest, 'AppCardCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'AppCardItem')

    return {response, body}
  }

  /**
   * Deletes an app card item from a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete app card item
   * @param boardId Unique identifier (ID) of the board from which you want to delete an item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteAppCardItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/app_cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteAppCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteAppCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific app card item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get app card item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getAppCardItem(boardId: string, itemId: string): Promise<{response: Response; body: AppCardItem}> {
    const localVarPath = '/v2/boards/{board_id}/app_cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getAppCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getAppCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'AppCardItem')

    return {response, body}
  }

  /**
   * Updates an app card item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update app card item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param appCardUpdateRequest
   */
  async updateAppCardItem(
    boardId: string,
    itemId: string,
    appCardUpdateRequest: AppCardUpdateRequest,
  ): Promise<{response: Response; body: AppCardItem}> {
    const localVarPath = '/v2/boards/{board_id}/app_cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateAppCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateAppCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(appCardUpdateRequest, 'AppCardUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'AppCardItem')

    return {response, body}
  }

  /**
   * Returns a list of usage metrics for a specific app for a given time range, grouped by requested time period.  This endpoint requires an app management API token. It can be generated in the <a href=\"https://developers.miro.com/?features=appMetricsToken#your-apps\">Your Apps</a> section of Developer Hub.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get app metrics
   * @param appId ID of the app to get metrics for.
   * @param startDate Start date of the period in UTC format. For example, 2024-12-31.
   * @param endDate End date of the period in UTC format. For example, 2024-12-31.
   * @param period Group data by this time period.
   */
  async getMetrics(
    appId: string,
    startDate: string,
    endDate: string,
    query?: {
      period?: 'DAY' | 'WEEK' | 'MONTH'
    },
  ): Promise<{response: Response; body: Array<GetMetrics200ResponseInner>}> {
    const localVarPath = '/v2-experimental/apps/{app_id}/metrics'.replace(
      '{' + 'app_id' + '}',
      encodeURIComponent(String(appId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'appId' is not null or undefined
    if (appId === null || appId === undefined) {
      throw new Error('Required parameter appId was null or undefined when calling getMetrics.')
    }

    // verify required parameter 'startDate' is not null or undefined
    if (startDate === null || startDate === undefined) {
      throw new Error('Required parameter startDate was null or undefined when calling getMetrics.')
    }

    if (startDate !== undefined) {
      localVarQueryParameters.append('startDate', ObjectSerializer.serialize(startDate, 'string'))
    }

    // verify required parameter 'endDate' is not null or undefined
    if (endDate === null || endDate === undefined) {
      throw new Error('Required parameter endDate was null or undefined when calling getMetrics.')
    }

    if (endDate !== undefined) {
      localVarQueryParameters.append('endDate', ObjectSerializer.serialize(endDate, 'string'))
    }

    if (query?.period !== undefined) {
      localVarQueryParameters.append('period', ObjectSerializer.serialize(query?.period, "'DAY' | 'WEEK' | 'MONTH'"))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Array<GetMetrics200ResponseInner>')

    return {response, body}
  }

  /**
   * Returns total usage metrics for a specific app since the app was created.  This endpoint requires an app management API token. It can be generated in <a href=\"https://developers.miro.com/?features=appMetricsToken#your-apps\">your apps</a> section of Developer Hub.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get total app metrics
   * @param appId ID of the app to get total metrics for.
   */
  async getMetricsTotal(appId: string): Promise<{response: Response; body: GetMetricsTotal200Response}> {
    const localVarPath = '/v2-experimental/apps/{app_id}/metrics-total'.replace(
      '{' + 'app_id' + '}',
      encodeURIComponent(String(appId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'appId' is not null or undefined
    if (appId === null || appId === undefined) {
      throw new Error('Required parameter appId was null or undefined when calling getMetricsTotal.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetMetricsTotal200Response')

    return {response, body}
  }

  /**
   * Retrieves a page of audit events within your organization\'s configured audit log retention period.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>auditlogs:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a>
   * @summary Get audit logs
   * @param createdAfter Retrieve audit logs created after the date and time provided. This is the start date of the duration for which you want to retrieve audit logs. For example, if you want to retrieve audit logs between &#x60;2023-03-30T17:26:50.000Z&#x60; and &#x60;2023-04-30T17:26:50.000Z&#x60;, provide &#x60;2023-03-30T17:26:50.000Z&#x60; as the value for the &#x60;createdAfter&#x60; parameter.&lt;br&gt;Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), including milliseconds and a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).\&quot;
   * @param createdBefore Retrieve audit logs created before the date and time provided. This is the end date of the duration for which you want to retrieve audit logs. For example, if you want to retrieve audit logs between &#x60;2023-03-30T17:26:50.000Z&#x60; and &#x60;2023-04-30T17:26:50.000Z&#x60;, provide &#x60;2023-04-30T17:26:50.000Z&#x60; as the value for the &#x60;createdBefore&#x60; parameter.&lt;br&gt;Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), including milliseconds and a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
   * @param cursor A cursor-paginated method returns a portion of the total set of results based on the &#x60;limit&#x60; specified and a &#x60;cursor&#x60; that points to the next portion of the results. To retrieve the next set of results of the collection, set the &#x60;cursor&#x60; parameter in your next request to the appropriate cursor value returned in the response.
   * @param limit Maximum number of results returned based on the &#x60;limit&#x60; specified in the request. For example, if there are &#x60;30&#x60; results, the request has no &#x60;cursor&#x60; value, and the &#x60;limit&#x60; is set to &#x60;20&#x60;,the &#x60;size&#x60; of the results will be &#x60;20&#x60;. The rest of the results will not be returned. To retrieve the rest of the results, you must make another request and set the appropriate value for the &#x60;cursor&#x60; parameter value that  you obtained from the response.&lt;br&gt;Default: &#x60;100&#x60;
   * @param sorting Sort order in which you want to view the result set. Based on the value you provide, the results are sorted in an ascending or descending order of the audit log creation date (audit log &#x60;createdAt&#x60; parameter).&lt;br&gt;Default: &#x60;ASC&#x60;
   * @param eventTypes Filters results to only include events with one of the given event types. Provide multiple values as a comma-separated list (maximum 50 values). When values are combined with OR, an event with any of the given types is included. Use AND to combine with the other filter parameters (&#x60;eventCategories&#x60;, &#x60;actorIds&#x60;, &#x60;objectIds&#x60;). Exceeding 50 values or providing an invalid value returns a &#x60;400&#x60; response.
   * @param eventCategories Filters results to only include events in one of the given event categories. Provide multiple values as a comma-separated list (maximum 50 values). When values are combined with OR, an event with any of the given categories is included. Use AND to combine with the other filter parameters (&#x60;eventTypes&#x60;, &#x60;actorIds&#x60;, &#x60;objectIds&#x60;). Exceeding 50 values or providing an invalid value returns a &#x60;400&#x60; response.
   * @param actorIds Filters results to only include events performed by one of the given actor ids. Provide multiple values as a comma-separated list (maximum 50 values). When values are combined with OR, an event performed by any of the given actors is included. Use AND to combine with the other filter parameters (&#x60;eventTypes&#x60;, &#x60;eventCategories&#x60;, &#x60;objectIds&#x60;). Exceeding 50 values returns a &#x60;400&#x60; response.
   * @param objectIds Filters results to only include events affecting one of the given object ids. Provide multiple values as a comma-separated list (maximum 50 values). When values are combined with OR, an event affecting any of the given objects is included. Use AND to combine with the other filter parameters (&#x60;eventTypes&#x60;, &#x60;eventCategories&#x60;, &#x60;actorIds&#x60;). Exceeding 50 values returns a &#x60;400&#x60; response.
   */
  async enterpriseGetAuditLogs(
    createdAfter: string,
    createdBefore: string,
    query?: {
      cursor?: string

      limit?: number

      sorting?: 'ASC' | 'DESC'

      eventTypes?: Array<string>

      eventCategories?: Array<
        | 'administration'
        | 'user_management'
        | 'boards_and_templates'
        | 'projects'
        | 'authentication'
        | 'user_profile'
        | 'miro_ai'
        | 'integrations'
        | 'video_calls'
        | 'blueprints'
      >

      actorIds?: Array<string>

      objectIds?: Array<string>
    },
  ): Promise<{response: Response; body: AuditPage}> {
    const localVarPath = '/v2/audit/logs'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'createdAfter' is not null or undefined
    if (createdAfter === null || createdAfter === undefined) {
      throw new Error('Required parameter createdAfter was null or undefined when calling enterpriseGetAuditLogs.')
    }

    if (createdAfter !== undefined) {
      localVarQueryParameters.append('createdAfter', ObjectSerializer.serialize(createdAfter, 'string'))
    }

    // verify required parameter 'createdBefore' is not null or undefined
    if (createdBefore === null || createdBefore === undefined) {
      throw new Error('Required parameter createdBefore was null or undefined when calling enterpriseGetAuditLogs.')
    }

    if (createdBefore !== undefined) {
      localVarQueryParameters.append('createdBefore', ObjectSerializer.serialize(createdBefore, 'string'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.sorting !== undefined) {
      localVarQueryParameters.append('sorting', ObjectSerializer.serialize(query?.sorting, "'ASC' | 'DESC'"))
    }

    if (query?.eventTypes !== undefined) {
      localVarQueryParameters.append('eventTypes', ObjectSerializer.serialize(query?.eventTypes, 'Array<string>'))
    }

    if (query?.eventCategories !== undefined) {
      localVarQueryParameters.append(
        'eventCategories',
        ObjectSerializer.serialize(
          query?.eventCategories,
          "Array<'administration' | 'user_management' | 'boards_and_templates' | 'projects' | 'authentication' | 'user_profile' | 'miro_ai' | 'integrations' | 'video_calls' | 'blueprints'>",
        ),
      )
    }

    if (query?.actorIds !== undefined) {
      localVarQueryParameters.append('actorIds', ObjectSerializer.serialize(query?.actorIds, 'Array<string>'))
    }

    if (query?.objectIds !== undefined) {
      localVarQueryParameters.append('objectIds', ObjectSerializer.serialize(query?.objectIds, 'Array<string>'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'AuditPage')

    return {response, body}
  }

  /**
   * Retrieves board classification for a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get board classification
   * @param orgId id of the organization
   * @param teamId id of the team
   * @param boardId Unique identifier of the board that you want to retrieve.
   */
  async enterpriseDataclassificationBoardGet(
    orgId: string,
    teamId: string,
    boardId: string,
  ): Promise<{response: Response; body: BoardDataClassificationLabel}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/boards/{board_id}/data-classification'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationBoardGet.',
      )
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error(
        'Required parameter teamId was null or undefined when calling enterpriseDataclassificationBoardGet.',
      )
    }
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error(
        'Required parameter boardId was null or undefined when calling enterpriseDataclassificationBoardGet.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardDataClassificationLabel')

    return {response, body}
  }

  /**
   * Updates board classification for an existing board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update board classification
   * @param orgId id of the organization
   * @param teamId id of the team
   * @param boardId Unique identifier of the board that you want to update.
   * @param dataClassificationLabelId
   */
  async enterpriseDataclassificationBoardSet(
    orgId: string,
    teamId: string,
    boardId: string,
    dataClassificationLabelId: DataClassificationLabelId,
  ): Promise<{response: Response; body: BoardDataClassificationLabel}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/boards/{board_id}/data-classification'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationBoardSet.',
      )
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error(
        'Required parameter teamId was null or undefined when calling enterpriseDataclassificationBoardSet.',
      )
    }
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error(
        'Required parameter boardId was null or undefined when calling enterpriseDataclassificationBoardSet.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(dataClassificationLabelId, 'DataClassificationLabelId')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardDataClassificationLabel')

    return {response, body}
  }

  /**
   * Retrieves board classification settings for an existing organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get organization settings
   * @param orgId id of the organization
   */
  async enterpriseDataclassificationOrganizationSettingsGet(
    orgId: string,
  ): Promise<{response: Response; body: DataClassificationOrganizationSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/data-classification-settings'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationOrganizationSettingsGet.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DataClassificationOrganizationSettings')

    return {response, body}
  }

  /**
   * Updates board classification for not-classified only or all boards in an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Bulk update boards classification
   * @param orgId id of the organization
   * @param teamId id of the team
   * @param updateBoardsDataClassificationLabelRequest
   */
  async enterpriseDataclassificationTeamBoardsBulk(
    orgId: string,
    teamId: string,
    updateBoardsDataClassificationLabelRequest: UpdateBoardsDataClassificationLabelRequest,
  ): Promise<{response: Response; body: UpdateBoardsDataClassificationLabel}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/data-classification'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationTeamBoardsBulk.',
      )
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error(
        'Required parameter teamId was null or undefined when calling enterpriseDataclassificationTeamBoardsBulk.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(
        ObjectSerializer.serialize(
          updateBoardsDataClassificationLabelRequest,
          'UpdateBoardsDataClassificationLabelRequest',
        ),
      ),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UpdateBoardsDataClassificationLabel')

    return {response, body}
  }

  /**
   * Retrieves board classification settings for an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get team settings
   * @param orgId id of the organization
   * @param teamId id of the team
   */
  async enterpriseDataclassificationTeamSettingsGet(
    orgId: string,
    teamId: string,
  ): Promise<{response: Response; body: DataClassificationTeamSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/data-classification-settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationTeamSettingsGet.',
      )
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error(
        'Required parameter teamId was null or undefined when calling enterpriseDataclassificationTeamSettingsGet.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DataClassificationTeamSettings')

    return {response, body}
  }

  /**
   * Updates board classification settings for an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update team settings
   * @param orgId id of the organization
   * @param teamId id of the team
   * @param updateTeamSettingsRequest
   */
  async enterpriseDataclassificationTeamSettingsSet(
    orgId: string,
    teamId: string,
    updateTeamSettingsRequest: UpdateTeamSettingsRequest,
  ): Promise<{response: Response; body: DataClassificationTeamSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/data-classification-settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseDataclassificationTeamSettingsSet.',
      )
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error(
        'Required parameter teamId was null or undefined when calling enterpriseDataclassificationTeamSettingsSet.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateTeamSettingsRequest, 'UpdateTeamSettingsRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DataClassificationTeamSettings')

    return {response, body}
  }

  /**
   * Retrieves content changes for board items within your organization. Content changes are actions that users can perform on board items, such as updating a sticky note\'s text. You can retrieve results for a specific time period. You can also filter results based on the board IDs and the emails of users who created, modified, or deleted a board item. Additionally, results can be paginated for easier viewing and processing. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>contentlogs:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin.</p>
   * @summary Retrieve content change logs of board items
   * @param orgId Unique identifier of the organization.
   * @param from Filter content logs based on the date and time when the board item was last modified. This is the start date and time for the modified date duration. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
   * @param to Filter content logs based on the date and time when the board item was last modified. This is the end date and time for the modified date duration. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
   * @param boardIds List of board IDs for which you want to retrieve the content logs.
   * @param emails Filter content logs based on the list of emails of users who created, modified, or deleted the board item.
   * @param cursor A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, set the cursor parameter equal to the cursor value you received in the response of the previous request.
   * @param limit The maximum number of results to return per call. If the number of logs in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   * @param sorting Sort order in which you want to view the result set based on the modified date. To sort by an ascending modified date, specify &#x60;asc&#x60;. To sort by a descending modified date, specify &#x60;desc&#x60;.
   */
  async enterpriseBoardContentItemLogsFetch(
    orgId: string,
    from: Date,
    to: Date,
    query?: {
      boardIds?: Array<string>

      emails?: Array<string>

      cursor?: string

      limit?: number

      sorting?: 'asc' | 'desc'
    },
  ): Promise<{response: Response; body: GetBoardItemContentLogsResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/content-logs/items'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseBoardContentItemLogsFetch.',
      )
    }

    if (query?.boardIds !== undefined) {
      localVarQueryParameters.append('board_ids', ObjectSerializer.serialize(query?.boardIds, 'Array<string>'))
    }

    if (query?.emails !== undefined) {
      localVarQueryParameters.append('emails', ObjectSerializer.serialize(query?.emails, 'Array<string>'))
    }

    // verify required parameter 'from' is not null or undefined
    if (from === null || from === undefined) {
      throw new Error('Required parameter from was null or undefined when calling enterpriseBoardContentItemLogsFetch.')
    }

    if (from !== undefined) {
      localVarQueryParameters.append('from', ObjectSerializer.serialize(from, 'Date'))
    }

    // verify required parameter 'to' is not null or undefined
    if (to === null || to === undefined) {
      throw new Error('Required parameter to was null or undefined when calling enterpriseBoardContentItemLogsFetch.')
    }

    if (to !== undefined) {
      localVarQueryParameters.append('to', ObjectSerializer.serialize(to, 'Date'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.sorting !== undefined) {
      localVarQueryParameters.append('sorting', ObjectSerializer.serialize(query?.sorting, "'asc' | 'desc'"))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetBoardItemContentLogsResponse')

    return {response, body}
  }

  /**
   * Retrieves the result of the board export job. The response provides more information about the board export job, such as the S3 link to the files created.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get results for board export job
   * @param orgId Unique identifier of the organization.
   * @param jobId Unique identifier of the job.
   */
  async enterpriseBoardExportJobResults(
    orgId: string,
    jobId: string,
  ): Promise<{response: Response; body: BoardExportResult}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs/{job_id}/results'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'job_id' + '}', encodeURIComponent(String(jobId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardExportJobResults.')
    }
    // verify required parameter 'jobId' is not null or undefined
    if (jobId === null || jobId === undefined) {
      throw new Error('Required parameter jobId was null or undefined when calling enterpriseBoardExportJobResults.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportResult')

    return {response, body}
  }

  /**
   * Retrieves the status of the board export job.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get board export job status
   * @param orgId Unique identifier of the organization.
   * @param jobId Unique identifier of the board export job.
   */
  async enterpriseBoardExportJobStatus(
    orgId: string,
    jobId: string,
  ): Promise<{response: Response; body: BoardExportJobStatus}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs/{job_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'job_id' + '}', encodeURIComponent(String(jobId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardExportJobStatus.')
    }
    // verify required parameter 'jobId' is not null or undefined
    if (jobId === null || jobId === undefined) {
      throw new Error('Required parameter jobId was null or undefined when calling enterpriseBoardExportJobStatus.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportJobStatus')

    return {response, body}
  }

  /**
   * Retrieves the list of tasks for the board export job.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get board export job tasks list
   * @param orgId Unique identifier of the organization.
   * @param jobId Unique identifier of the board export job.
   * @param status Filters the list of board export tasks by their status. Accepts an array of statuses such as TASK_STATUS_CREATED, TASK_STATUS_CANCELLED, TASK_STATUS_SCHEDULED, TASK_STATUS_SUCCESS or TASK_STATUS_ERROR.
   * @param cursor A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, set the cursor parameter equal to the cursor value you received in the response of the previous request.
   * @param limit The maximum number of results to return per call. If the number of tasks in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   */
  async enterpriseBoardExportJobTasks(
    orgId: string,
    jobId: string,
    query?: {
      status?: Array<string>

      cursor?: string

      limit?: number
    },
  ): Promise<{response: Response; body: BoardExportJobTasksList}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs/{job_id}/tasks'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'job_id' + '}', encodeURIComponent(String(jobId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardExportJobTasks.')
    }
    // verify required parameter 'jobId' is not null or undefined
    if (jobId === null || jobId === undefined) {
      throw new Error('Required parameter jobId was null or undefined when calling enterpriseBoardExportJobTasks.')
    }

    if (query?.status !== undefined) {
      localVarQueryParameters.append('status', ObjectSerializer.serialize(query?.status, 'Array<string>'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportJobTasksList')

    return {response, body}
  }

  /**
   * Retrieves the list of board export jobs based on the filters provided in the request.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get board export jobs list
   * @param orgId Unique identifier of the organization.
   * @param status Status of the board export jobs that you want to retrieve, such as JOB_STATUS_CREATED, JOB_STATUS_IN_PROGRESS, JOB_STATUS_CANCELLED or JOB_STATUS_FINISHED.
   * @param creatorId Unique identifier of the board export job creator.
   * @param cursor A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, set the cursor parameter equal to the cursor value you received in the response of the previous request.
   * @param limit The maximum number of results to return per call. If the number of jobs in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   */
  async enterpriseBoardExportJobs(
    orgId: string,
    query?: {
      status?: Array<string>

      creatorId?: Array<number>

      cursor?: string

      limit?: number
    },
  ): Promise<{response: Response; body: BoardExportJobsList}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardExportJobs.')
    }

    if (query?.status !== undefined) {
      localVarQueryParameters.append('status', ObjectSerializer.serialize(query?.status, 'Array<string>'))
    }

    if (query?.creatorId !== undefined) {
      localVarQueryParameters.append('creatorId', ObjectSerializer.serialize(query?.creatorId, 'Array<number>'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportJobsList')

    return {response, body}
  }

  /**
   * Creates an export job for one or more boards.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create board export job
   * @param orgId Unique identifier of the organization.
   * @param requestId Unique identifier of the board export job.
   * @param createBoardExportRequest
   */
  async enterpriseCreateBoardExport(
    orgId: string,
    requestId: string,
    createBoardExportRequest: CreateBoardExportRequest,
  ): Promise<{response: Response; body: BoardExportJobId}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseCreateBoardExport.')
    }

    // verify required parameter 'requestId' is not null or undefined
    if (requestId === null || requestId === undefined) {
      throw new Error('Required parameter requestId was null or undefined when calling enterpriseCreateBoardExport.')
    }

    if (requestId !== undefined) {
      localVarQueryParameters.append('request_id', ObjectSerializer.serialize(requestId, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createBoardExportRequest, 'CreateBoardExportRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportJobId')

    return {response, body}
  }

  /**
   * Creates a link to download the results of a board export task.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create task export link
   * @param orgId Unique identifier of the organization.
   * @param jobId Unique identifier of the board export job.
   * @param taskId Unique identifier of the board export task.
   */
  async enterpriseCreateBoardExportTaskExportLink(
    orgId: string,
    jobId: string,
    taskId: string,
  ): Promise<{response: Response; body: BoardExportTaskExportLink}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs/{job_id}/tasks/{task_id}/export-link'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'job_id' + '}', encodeURIComponent(String(jobId)))
      .replace('{' + 'task_id' + '}', encodeURIComponent(String(taskId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error(
        'Required parameter orgId was null or undefined when calling enterpriseCreateBoardExportTaskExportLink.',
      )
    }
    // verify required parameter 'jobId' is not null or undefined
    if (jobId === null || jobId === undefined) {
      throw new Error(
        'Required parameter jobId was null or undefined when calling enterpriseCreateBoardExportTaskExportLink.',
      )
    }
    // verify required parameter 'taskId' is not null or undefined
    if (taskId === null || taskId === undefined) {
      throw new Error(
        'Required parameter taskId was null or undefined when calling enterpriseCreateBoardExportTaskExportLink.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardExportTaskExportLink')

    return {response, body}
  }

  /**
   * Updates the status of the board export job.<br/>Currently, only the cancellation of an ongoing export job is supported.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:export</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin and eDiscovery is enabled in the Settings. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update board export job status
   * @param orgId Unique identifier of the organization.
   * @param jobId Unique identifier of the board export job.
   * @param enterpriseUpdateBoardExportJobRequest
   */
  async enterpriseUpdateBoardExportJob(
    orgId: string,
    jobId: string,

    enterpriseUpdateBoardExportJobRequest?: EnterpriseUpdateBoardExportJobRequest,
  ): Promise<{response: Response; body: EnterpriseUpdateBoardExportJob200Response}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/export/jobs/{job_id}/status'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'job_id' + '}', encodeURIComponent(String(jobId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateBoardExportJob.')
    }
    // verify required parameter 'jobId' is not null or undefined
    if (jobId === null || jobId === undefined) {
      throw new Error('Required parameter jobId was null or undefined when calling enterpriseUpdateBoardExportJob.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(
        ObjectSerializer.serialize(enterpriseUpdateBoardExportJobRequest, 'EnterpriseUpdateBoardExportJobRequest'),
      ),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'EnterpriseUpdateBoardExportJob200Response')

    return {response, body}
  }

  /**
   * Retrieves a pageable list of members for a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get all board members
   * @param boardId Unique identifier (ID) of the board to which the board member belongs.
   * @param limit
   * @param offset
   */
  async getBoardMembers(
    boardId: string,
    query?: {
      limit?: string

      offset?: string
    },
  ): Promise<{response: Response; body: BoardMembersPagedResponse}> {
    const localVarPath = '/v2/boards/{board_id}/members'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getBoardMembers.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.offset !== undefined) {
      localVarQueryParameters.append('offset', ObjectSerializer.serialize(query?.offset, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardMembersPagedResponse')

    return {response, body}
  }

  /**
   * Retrieves information for a board member.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific board member
   * @param boardId Unique identifier (ID) of the board to which the board member belongs.
   * @param boardMemberId Unique identifier (ID) of the board member whose role you want to retrieve.
   */
  async getSpecificBoardMember(
    boardId: string,
    boardMemberId: string,
  ): Promise<{response: Response; body: BoardMemberWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/members/{board_member_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'board_member_id' + '}', encodeURIComponent(String(boardMemberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getSpecificBoardMember.')
    }
    // verify required parameter 'boardMemberId' is not null or undefined
    if (boardMemberId === null || boardMemberId === undefined) {
      throw new Error('Required parameter boardMemberId was null or undefined when calling getSpecificBoardMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardMemberWithLinks')

    return {response, body}
  }

  /**
   * Removes a board member from a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Remove board member
   * @param boardId Unique identifier (ID) of the board from which you want to delete an item.
   * @param boardMemberId Unique identifier (ID) of the board member whose role you want to delete.
   */
  async removeBoardMember(boardId: string, boardMemberId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/members/{board_member_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'board_member_id' + '}', encodeURIComponent(String(boardMemberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling removeBoardMember.')
    }
    // verify required parameter 'boardMemberId' is not null or undefined
    if (boardMemberId === null || boardMemberId === undefined) {
      throw new Error('Required parameter boardMemberId was null or undefined when calling removeBoardMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Shares the board and Invites new members to collaborate on a board by sending an invitation email. Depending on the board\'s Sharing policy, there might be various scenarios where membership in the team is required in order to share the board with a user.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Share board
   * @param boardId Unique identifier (ID) of the board to which the board member belongs.
   * @param boardMembersInvite
   */
  async shareBoard(
    boardId: string,
    boardMembersInvite: BoardMembersInvite,
  ): Promise<{response: Response; body: InvitationResult}> {
    const localVarPath = '/v2/boards/{board_id}/members'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling shareBoard.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(boardMembersInvite, 'BoardMembersInvite')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'InvitationResult')

    return {response, body}
  }

  /**
   * Updates the role of a board member.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update board member
   * @param boardId Unique identifier (ID) of the board for which you want to update the role of the board member.
   * @param boardMemberId Unique identifier (ID) of the board member whose role you want to update.
   * @param boardMemberChanges
   */
  async updateBoardMember(
    boardId: string,
    boardMemberId: string,
    boardMemberChanges: BoardMemberChanges,
  ): Promise<{response: Response; body: BoardMemberWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/members/{board_member_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'board_member_id' + '}', encodeURIComponent(String(boardMemberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateBoardMember.')
    }
    // verify required parameter 'boardMemberId' is not null or undefined
    if (boardMemberId === null || boardMemberId === undefined) {
      throw new Error('Required parameter boardMemberId was null or undefined when calling updateBoardMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(boardMemberChanges, 'BoardMemberChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardMemberWithLinks')

    return {response, body}
  }

  /**
   * Creates a copy of an existing board. You can also update the name, description, sharing policy, and permissions policy for the new board in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a><br/>
   * @summary Copy board
   * @param copyFrom Unique identifier (ID) of the board that you want to copy.
   * @param copyBoardChanges
   */
  async copyBoard(
    copyFrom: string,

    copyBoardChanges?: CopyBoardChanges,
  ): Promise<{response: Response; body: BoardWithLinksAndWithoutProject}> {
    const localVarPath = '/v2/boards'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'copyFrom' is not null or undefined
    if (copyFrom === null || copyFrom === undefined) {
      throw new Error('Required parameter copyFrom was null or undefined when calling copyBoard.')
    }

    if (copyFrom !== undefined) {
      localVarQueryParameters.append('copy_from', ObjectSerializer.serialize(copyFrom, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(copyBoardChanges, 'CopyBoardChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardWithLinksAndWithoutProject')

    return {response, body}
  }

  /**
   * Creates a board with the specified name and sharing policies.<br/><h4>Note</h4> You can only create up to 3 team boards with the free plan.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Create board
   * @param boardChanges
   */
  async createBoard(boardChanges?: BoardChanges): Promise<{response: Response; body: BoardWithLinks}> {
    const localVarPath = '/v2/boards'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(boardChanges, 'BoardChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardWithLinks')

    return {response, body}
  }

  /**
   * Deletes a board. Deleted boards go to Trash (on paid plans) and can be restored via UI within 90 days after deletion.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete board
   * @param boardId Unique identifier (ID) of the board that you want to delete.
   */
  async deleteBoard(boardId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}'.replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteBoard.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves a list of boards accessible to the user associated with the provided access token. This endpoint supports filtering and sorting through URL query parameters. Customize the response by specifying `team_id`, `project_id`, or other query parameters. Filtering by `team_id` or `project_id` (or both) returns results instantly. For other filters, allow a few seconds for indexing of newly created boards.  When the `query` parameter is provided, results are capped at the first 10,000 matching boards (`offset` + `limit` must not exceed 10,000). To page through more boards, narrow the result set with `team_id`, `project_id`, or `owner` instead of relying on a higher `offset`.  If you\'re an Enterprise customer with Company Admin permissions: - Enable **Content Admin** permissions to retrieve all boards, including private boards (those not explicitly shared with you). For details, see the [Content Admin Permissions for Company Admins](https://help.miro.com/hc/en-us/articles/360012777280-Content-Admin-permissions-for-Company-Admins). - Note that **Private board contents remain inaccessible**. The API allows you to verify their existence but prevents viewing their contents to uphold security best practices. Unauthorized access attempts will return an error. <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get boards
   * @param teamId
   * @param projectId
   * @param query
   * @param owner
   * @param limit
   * @param offset
   * @param sort
   */
  async getBoards(query?: {
    teamId?: string

    projectId?: string

    query?: string

    owner?: string

    limit?: string

    offset?: string

    sort?: 'default' | 'last_modified' | 'last_opened' | 'last_created' | 'alphabetically'
  }): Promise<{response: Response; body: BoardsPagedResponse}> {
    const localVarPath = '/v2/boards'
    let localVarQueryParameters = new URLSearchParams()

    if (query?.teamId !== undefined) {
      localVarQueryParameters.append('team_id', ObjectSerializer.serialize(query?.teamId, 'string'))
    }

    if (query?.projectId !== undefined) {
      localVarQueryParameters.append('project_id', ObjectSerializer.serialize(query?.projectId, 'string'))
    }

    if (query?.query !== undefined) {
      localVarQueryParameters.append('query', ObjectSerializer.serialize(query?.query, 'string'))
    }

    if (query?.owner !== undefined) {
      localVarQueryParameters.append('owner', ObjectSerializer.serialize(query?.owner, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.offset !== undefined) {
      localVarQueryParameters.append('offset', ObjectSerializer.serialize(query?.offset, 'string'))
    }

    if (query?.sort !== undefined) {
      localVarQueryParameters.append(
        'sort',
        ObjectSerializer.serialize(
          query?.sort,
          "'default' | 'last_modified' | 'last_opened' | 'last_created' | 'alphabetically'",
        ),
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardsPagedResponse')

    return {response, body}
  }

  /**
   * Retrieves information about a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific board
   * @param boardId Unique identifier (ID) of the board that you want to retrieve.
   */
  async getSpecificBoard(boardId: string): Promise<{response: Response; body: BoardWithLinksAndLastOpened}> {
    const localVarPath = '/v2/boards/{board_id}'.replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getSpecificBoard.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardWithLinksAndLastOpened')

    return {response, body}
  }

  /**
   * Updates a specific board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update board
   * @param boardId Unique identifier (ID) of the board that you want to update.
   * @param boardChanges
   */
  async updateBoard(boardId: string, boardChanges: BoardChanges): Promise<{response: Response; body: BoardWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}'.replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateBoard.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(boardChanges, 'BoardChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardWithLinks')

    return {response, body}
  }

  /**
   * Adds different types of items to a board. You can add up to 20 items of the same or different type per create call. For example, you can create 3 shape items, 4 card items, and 5 sticky notes in one create call. The bulk create operation is transactional. If any item\'s create operation fails, the create operation for all the remaining items also fails, and none of the items will be created. <br/><br>To try out this API in our documentation:<br/><br>1. In the **BODY PARAMS** section, scroll down until you see **ADD OBJECT** (Figure 1).<br><br><img alt=“add src=\"https://files.readme.io/570dac1-small-add_object.png\"><br>Figure 1. Add object user interface in readme<br><br>2. Click **ADD OBJECT**, and then select or enter the appropriate values for parameters of the item that you want to add.<br><br>3. Repeat steps 1 and 2 for each item that you want to add.<br> <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> per item. For example, if you want to create one sticky note, one card, and one shape item in one call, the rate limiting applicable will be 300 credits. This is because create item calls take Level 2 rate limiting of 100 credits each, 100 for sticky note, 100 for card, and 100 for shape item.
   * @summary Create items in bulk
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param itemCreate
   */
  async createItems(boardId: string, itemCreate: Array<ItemCreate>): Promise<{response: Response; body: Items}> {
    const localVarPath = '/v2/boards/{board_id}/items/bulk'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createItems.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(itemCreate, 'Array<ItemCreate>')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Items')

    return {response, body}
  }

  /**
   * Adds different types of items to a board using files from a device. You can add up to 20 items of the same or different type per create call. For example, you can create 5 document items and 5 images in one create call.  The bulk create operation is transactional. If any item\'s create operation fails, the create operation for all the remaining items also fails, and none of the items will be created. To try out this API in our documentation: 1. In the **BODY PARAMS** section, select **ADD FILE**, and then upload a local file. Repeat for each item that you want to add. 2. Upload a JSON file that contains the bulk data for the items you want to create.  <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> per item<br/>
   * @summary Create items in bulk using file from device
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param data JSON file containing bulk data, where each object represents an item to be created. For details, see [JSON file example](https://developers.miro.com/reference/json-data-example).
   * @param resources Array of items to create (PDFs, images, etc.). Maximum of 20 items.
   */
  async createItemsInBulkUsingFileFromDevice(
    boardId: string,
    data: RequestFile,
    resources: Array<RequestFile>,
  ): Promise<{response: Response; body: Items}> {
    const localVarPath = '/v2/boards/{board_id_Platformcreateitemsinbulkusingfilefromdevice}/items/bulk'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error(
        'Required parameter boardId was null or undefined when calling createItemsInBulkUsingFileFromDevice.',
      )
    }

    const formData = new FormData()
    let extension = ''
    if (data) {
      if ('createItemsInBulkUsingFileFromDevice'.includes('Image')) {
        extension = '.png'
      } else if ('createItemsInBulkUsingFileFromDevice'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('data', data, 'file' + extension)
    }
    if (resources) {
      if ('createItemsInBulkUsingFileFromDevice'.includes('Image')) {
        extension = '.png'
      } else if ('createItemsInBulkUsingFileFromDevice'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('resources', resources, 'file' + extension)
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      formData,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Items')

    return {response, body}
  }

  /**
   * Adds a card item to a board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create card item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param cardCreateRequest
   */
  async createCardItem(
    boardId: string,
    cardCreateRequest: CardCreateRequest,
  ): Promise<{response: Response; body: CardItem}> {
    const localVarPath = '/v2/boards/{board_id}/cards'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(cardCreateRequest, 'CardCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CardItem')

    return {response, body}
  }

  /**
   * Deletes a card item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete card item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteCardItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific card item on a board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get card item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getCardItem(boardId: string, itemId: string): Promise<{response: Response; body: CardItem}> {
    const localVarPath = '/v2/boards/{board_id}/cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CardItem')

    return {response, body}
  }

  /**
   * Updates a card item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update card item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param cardUpdateRequest
   */
  async updateCardItem(
    boardId: string,
    itemId: string,
    cardUpdateRequest: CardUpdateRequest,
  ): Promise<{response: Response; body: CardItem}> {
    const localVarPath = '/v2/boards/{board_id}/cards/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateCardItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateCardItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(cardUpdateRequest, 'CardUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CardItem')

    return {response, body}
  }

  /**
   * Adds a code widget item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create code widget item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param codeWidgetCreateRequest
   */
  async createCodeWidgetItem(
    boardId: string,

    codeWidgetCreateRequest?: CodeWidgetCreateRequest,
  ): Promise<{response: Response; body: CodeWidgetItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createCodeWidgetItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(codeWidgetCreateRequest, 'CodeWidgetCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CodeWidgetItem')

    return {response, body}
  }

  /**
   * Deletes a code widget item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete code widget item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteCodeWidgetItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteCodeWidgetItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteCodeWidgetItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific code widget item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get code widget item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getCodeWidgetItem(boardId: string, itemId: string): Promise<{response: Response; body: CodeWidgetItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getCodeWidgetItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getCodeWidgetItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CodeWidgetItem')

    return {response, body}
  }

  /**
   * Retrieves a list of code widget items for a specific board.  This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get code widget items
   * @param boardId Unique identifier (ID) of the board for which you want to retrieve the list of code widget items.
   * @param limit
   * @param cursor
   */
  async getCodeWidgetItems(
    boardId: string,
    query?: {
      limit?: string

      cursor?: string
    },
  ): Promise<{response: Response; body: CodeWidgetCursorPaged}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getCodeWidgetItems.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CodeWidgetCursorPaged')

    return {response, body}
  }

  /**
   * Updates the position of a code widget item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Move code widget item
   * @param boardId Unique identifier (ID) of the board where you want to move the item.
   * @param itemId Unique identifier (ID) of the item that you want to move.
   * @param positionChange
   */
  async moveCodeWidgetItem(
    boardId: string,
    itemId: string,
    positionChange: PositionChange,
  ): Promise<{response: Response; body: CodeWidgetItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets/{item_id}/position'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling moveCodeWidgetItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling moveCodeWidgetItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(positionChange, 'PositionChange')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CodeWidgetItem')

    return {response, body}
  }

  /**
   * Updates a code widget item on a board based on the data properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update code widget item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param codeWidgetUpdateRequest
   */
  async updateCodeWidgetItem(
    boardId: string,
    itemId: string,
    codeWidgetUpdateRequest: CodeWidgetUpdateRequest,
  ): Promise<{response: Response; body: CodeWidgetItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/code_widgets/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateCodeWidgetItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateCodeWidgetItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(codeWidgetUpdateRequest, 'CodeWidgetUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CodeWidgetItem')

    return {response, body}
  }

  /**
   * Adds a connector to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create connector
   * @param boardId Unique identifier (ID) of the board for which you want to create the connector.
   * @param connectorCreationData
   */
  async createConnector(
    boardId: string,
    connectorCreationData: ConnectorCreationData,
  ): Promise<{response: Response; body: ConnectorWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/connectors'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createConnector.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(connectorCreationData, 'ConnectorCreationData')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ConnectorWithLinks')

    return {response, body}
  }

  /**
   * Deletes the specified connector from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete connector
   * @param boardId Unique identifier (ID) of the board from which you want to delete the connector.
   * @param connectorId Unique identifier (ID) of the connector that you want to delete.
   */
  async deleteConnector(boardId: string, connectorId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/connectors/{connector_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'connector_id' + '}', encodeURIComponent(String(connectorId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteConnector.')
    }
    // verify required parameter 'connectorId' is not null or undefined
    if (connectorId === null || connectorId === undefined) {
      throw new Error('Required parameter connectorId was null or undefined when calling deleteConnector.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific connector on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific connector
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific connector.
   * @param connectorId Unique identifier (ID) of the connector that you want to retrieve.
   */
  async getConnector(boardId: string, connectorId: string): Promise<{response: Response; body: ConnectorWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/connectors/{connector_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'connector_id' + '}', encodeURIComponent(String(connectorId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getConnector.')
    }
    // verify required parameter 'connectorId' is not null or undefined
    if (connectorId === null || connectorId === undefined) {
      throw new Error('Required parameter connectorId was null or undefined when calling getConnector.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ConnectorWithLinks')

    return {response, body}
  }

  /**
   * Retrieves a list of connectors for a specific board.  This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request. For example, if you set the `limit` query parameter to `10` and the board contains 20 objects, the first call will return information about the first 10 objects in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get connectors
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a list of connectors.
   * @param limit
   * @param cursor
   */
  async getConnectors(
    boardId: string,
    query?: {
      limit?: string

      cursor?: string
    },
  ): Promise<{response: Response; body: ConnectorsCursorPaged}> {
    const localVarPath = '/v2/boards/{board_id}/connectors'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getConnectors.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ConnectorsCursorPaged')

    return {response, body}
  }

  /**
   * Updates a connector on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update connector
   * @param boardId Unique identifier (ID) of the board for which you want to update the connector.
   * @param connectorId Unique identifier (ID) of the connector that you want to update.
   * @param connectorChangesData
   */
  async updateConnector(
    boardId: string,
    connectorId: string,
    connectorChangesData: ConnectorChangesData,
  ): Promise<{response: Response; body: ConnectorWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/connectors/{connector_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'connector_id' + '}', encodeURIComponent(String(connectorId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateConnector.')
    }
    // verify required parameter 'connectorId' is not null or undefined
    if (connectorId === null || connectorId === undefined) {
      throw new Error('Required parameter connectorId was null or undefined when calling updateConnector.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(connectorChangesData, 'ConnectorChangesData')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ConnectorWithLinks')

    return {response, body}
  }

  /**
   * Retrieve metadata for the available resource types (User and Group) that are supported.
   * @summary Get resource type
   * @param resource
   */
  async getResourceType(resource: 'User' | 'Group'): Promise<{response: Response; body: ResourceType}> {
    const localVarPath = '/ResourceTypes/{resource}'.replace(
      '{' + 'resource' + '}',
      encodeURIComponent(String(resource)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'resource' is not null or undefined
    if (resource === null || resource === undefined) {
      throw new Error('Required parameter resource was null or undefined when calling getResourceType.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ResourceType')

    return {response, body}
  }

  /**
   * Retrieve information about how users, groups, and enterprise-user attributes URIs that are formatted.
   * @summary Get schema
   * @param uri Schema URI of a particular resource type.
   */
  async getSchema(
    uri:
      | 'urn:ietf:params:scim:schemas:core:2.0:User'
      | 'urn:ietf:params:scim:schemas:core:2.0:Group'
      | 'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User',
  ): Promise<{response: Response; body: SchemaResource}> {
    const localVarPath = '/Schemas/{uri}'.replace('{' + 'uri' + '}', encodeURIComponent(String(uri)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'uri' is not null or undefined
    if (uri === null || uri === undefined) {
      throw new Error('Required parameter uri was null or undefined when calling getSchema.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'SchemaResource')

    return {response, body}
  }

  /**
   * Retrieve information about which SCIM resources are supported. <br><br> Currently, Miro supports Users and Groups as Resource Types.
   * @summary List resource types
   */
  async listResourceTypes(): Promise<{response: Response; body: ResourceTypeListResponse}> {
    const localVarPath = '/ResourceTypes'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ResourceTypeListResponse')

    return {response, body}
  }

  /**
   * Retrieve metadata about Users, Groups, and extension attributes that are currently supported.
   * @summary List schemas
   */
  async listSchemas(): Promise<{response: Response; body: SchemaListResponse}> {
    const localVarPath = '/Schemas'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'SchemaListResponse')

    return {response, body}
  }

  /**
   * Retrieve supported operations and SCIM API basic configuration.
   * @summary Get Service Provider Config
   */
  async listServiceProviderConfigs(): Promise<{response: Response; body: ServiceProviderConfigResponse}> {
    const localVarPath = '/ServiceProviderConfig'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ServiceProviderConfigResponse')

    return {response, body}
  }

  /**
   * Adds a doc format item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create doc format item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param docFormatCreateRequest
   */
  async createDocFormatItem(
    boardId: string,
    docFormatCreateRequest: DocFormatCreateRequest,
  ): Promise<{response: Response; body: DocFormatItem}> {
    const localVarPath = '/v2/boards/{board_id}/docs'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createDocFormatItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(docFormatCreateRequest, 'DocFormatCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocFormatItem')

    return {response, body}
  }

  /**
   * Deletes a doc format item from the board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete doc format item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteDocFormatItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/docs/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteDocFormatItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteDocFormatItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific doc format item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get doc format item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   * @param textContentType Controls the contentType of the returned doc\&#39;s content.
   */
  async getDocFormatItem(
    boardId: string,
    itemId: string,
    query?: {
      textContentType?: 'html' | 'markdown'
    },
  ): Promise<{response: Response; body: DocFormatItem}> {
    const localVarPath = '/v2/boards/{board_id}/docs/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getDocFormatItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getDocFormatItem.')
    }

    if (query?.textContentType !== undefined) {
      localVarQueryParameters.append(
        'textContentType',
        ObjectSerializer.serialize(query?.textContentType, "'html' | 'markdown'"),
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocFormatItem')

    return {response, body}
  }

  /**
   * Adds a document item to a board by specifying the URL where the document is hosted.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create document item using URL
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param documentCreateRequest
   */
  async createDocumentItemUsingUrl(
    boardId: string,
    documentCreateRequest: DocumentCreateRequest,
  ): Promise<{response: Response; body: DocumentItem}> {
    const localVarPath = '/v2/boards/{board_id}/documents'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createDocumentItemUsingUrl.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(documentCreateRequest, 'DocumentCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocumentItem')

    return {response, body}
  }

  /**
   * Deletes a document item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete document item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteDocumentItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/documents/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteDocumentItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteDocumentItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific document item on a board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get document item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getDocumentItem(boardId: string, itemId: string): Promise<{response: Response; body: DocumentItem}> {
    const localVarPath = '/v2/boards/{board_id}/documents/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getDocumentItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getDocumentItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocumentItem')

    return {response, body}
  }

  /**
   * Updates a document item on a board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update document item using URL
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param documentUpdateRequest
   */
  async updateDocumentItemUsingUrl(
    boardId: string,
    itemId: string,
    documentUpdateRequest: DocumentUpdateRequest,
  ): Promise<{response: Response; body: DocumentItem}> {
    const localVarPath = '/v2/boards/{board_id}/documents/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateDocumentItemUsingUrl.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateDocumentItemUsingUrl.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(documentUpdateRequest, 'DocumentUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocumentItem')

    return {response, body}
  }

  /**
   * Adds a document item to a board by selecting file from device.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create document item using file from device
   * @param boardIdPlatformFileUpload Unique identifier (ID) of the board where you want to create the item.
   * @param resource Select a file to upload. Maximum file size is 6 MB.
   * @param data
   */
  async createDocumentItemUsingFileFromDevice(
    boardIdPlatformFileUpload: string,
    resource: RequestFile,

    data?: CreateDocumentItemUsingFileFromDeviceRequestData,
  ): Promise<{response: Response; body: DocumentItem}> {
    const localVarPath = '/v2/boards/{board_id_PlatformFileUpload}/documents'.replace(
      '{' + 'board_id_PlatformFileUpload' + '}',
      encodeURIComponent(String(boardIdPlatformFileUpload)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformFileUpload' is not null or undefined
    if (boardIdPlatformFileUpload === null || boardIdPlatformFileUpload === undefined) {
      throw new Error(
        'Required parameter boardIdPlatformFileUpload was null or undefined when calling createDocumentItemUsingFileFromDevice.',
      )
    }

    const formData = new FormData()
    let extension = ''
    if (data) {
      formData.append(
        'data',
        JSON.stringify(ObjectSerializer.serialize(data, 'CreateDocumentItemUsingFileFromDeviceRequestData')),
      )
    }
    if (resource) {
      if ('createDocumentItemUsingFileFromDevice'.includes('Image')) {
        extension = '.png'
      } else if ('createDocumentItemUsingFileFromDevice'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('resource', resource, 'file' + extension)
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      formData,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocumentItem')

    return {response, body}
  }

  /**
   * Updates a document item on a board by using file from a device.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update document item using file from device
   * @param boardIdPlatformFileUpload Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param resource Select a file to upload. Maximum file size is 6 MB.
   * @param data
   */
  async updateDocumentItemUsingFileFromDevice(
    boardIdPlatformFileUpload: string,
    itemId: string,
    resource: RequestFile,

    data?: UploadFileFromDeviceData,
  ): Promise<{response: Response; body: DocumentItem}> {
    const localVarPath = '/v2/boards/{board_id_PlatformFileUpload}/documents/{item_id}'
      .replace('{' + 'board_id_PlatformFileUpload' + '}', encodeURIComponent(String(boardIdPlatformFileUpload)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformFileUpload' is not null or undefined
    if (boardIdPlatformFileUpload === null || boardIdPlatformFileUpload === undefined) {
      throw new Error(
        'Required parameter boardIdPlatformFileUpload was null or undefined when calling updateDocumentItemUsingFileFromDevice.',
      )
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error(
        'Required parameter itemId was null or undefined when calling updateDocumentItemUsingFileFromDevice.',
      )
    }

    const formData = new FormData()
    let extension = ''
    if (data) {
      formData.append('data', JSON.stringify(ObjectSerializer.serialize(data, 'UploadFileFromDeviceData')))
    }
    if (resource) {
      if ('updateDocumentItemUsingFileFromDevice'.includes('Image')) {
        extension = '.png'
      } else if ('updateDocumentItemUsingFileFromDevice'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('resource', resource, 'file' + extension)
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      formData,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'DocumentItem')

    return {response, body}
  }

  /**
   * Adds an embed item containing external content to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create embed item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param embedCreateRequest
   */
  async createEmbedItem(
    boardId: string,
    embedCreateRequest: EmbedCreateRequest,
  ): Promise<{response: Response; body: EmbedItem}> {
    const localVarPath = '/v2/boards/{board_id}/embeds'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createEmbedItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(embedCreateRequest, 'EmbedCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'EmbedItem')

    return {response, body}
  }

  /**
   * Deletes an embed item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete embed item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteEmbedItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/embeds/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteEmbedItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteEmbedItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific embed item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get embed item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getEmbedItem(boardId: string, itemId: string): Promise<{response: Response; body: EmbedItem}> {
    const localVarPath = '/v2/boards/{board_id}/embeds/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getEmbedItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getEmbedItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'EmbedItem')

    return {response, body}
  }

  /**
   * Updates an embed item on a board based on the data properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update embed item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param embedUpdateRequest
   */
  async updateEmbedItem(
    boardId: string,
    itemId: string,
    embedUpdateRequest: EmbedUpdateRequest,
  ): Promise<{response: Response; body: EmbedItem}> {
    const localVarPath = '/v2/boards/{board_id}/embeds/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateEmbedItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateEmbedItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(embedUpdateRequest, 'EmbedUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'EmbedItem')

    return {response, body}
  }

  /**
   * Adds a flowchart shape item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create shape item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param shapeCreateRequest
   */
  async createShapeItemFlowchart(
    boardId: string,
    shapeCreateRequest: ShapeCreateRequest,
  ): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/shapes'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createShapeItemFlowchart.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(shapeCreateRequest, 'ShapeCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Deletes a flowchart shape item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete shape item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteShapeItemFlowchart(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteShapeItemFlowchart.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteShapeItemFlowchart.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves a list of items for a specific board. You can retrieve all items on the board, a list of child items inside a parent item, or a list of specific types of items by specifying URL query parameter values.  This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request. For example, if you set the `limit` query parameter to `10` and the board contains 20 objects, the first call will return information about the first 10 objects in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get items on board
   * @param boardId Unique identifier (ID) of the board for which you want to retrieve the list of available items.
   * @param limit
   * @param type
   * @param cursor
   */
  async getItemsExperimental(
    boardId: string,
    query?: {
      limit?: string

      type?: 'shape'

      cursor?: string
    },
  ): Promise<{response: Response; body: GenericItemCursorPaged}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/items'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getItemsExperimental.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.type !== undefined) {
      localVarQueryParameters.append('type', ObjectSerializer.serialize(query?.type, "'shape'"))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItemCursorPaged')

    return {response, body}
  }

  /**
   * Retrieves information for a specific shape item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get shape item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getShapeItemFlowchart(boardId: string, itemId: string): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getShapeItemFlowchart.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getShapeItemFlowchart.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Retrieves information for a specific item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific item on board
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getSpecificItemExperimental(boardId: string, itemId: string): Promise<{response: Response; body: GenericItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/items/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getSpecificItemExperimental.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getSpecificItemExperimental.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItem')

    return {response, body}
  }

  /**
   * Updates a flowchart shape item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update shape item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param shapeUpdateRequest
   */
  async updateShapeItemFlowchart(
    boardId: string,
    itemId: string,
    shapeUpdateRequest: ShapeUpdateRequest,
  ): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateShapeItemFlowchart.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateShapeItemFlowchart.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(shapeUpdateRequest, 'ShapeUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Adds a frame to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create frame
   * @param boardId Unique identifier (ID) of the board where you want to create a frame.
   * @param frameCreateRequest
   */
  async createFrameItem(
    boardId: string,
    frameCreateRequest: FrameCreateRequest,
  ): Promise<{response: Response; body: FrameItem}> {
    const localVarPath = '/v2/boards/{board_id}/frames'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createFrameItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(frameCreateRequest, 'FrameCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'FrameItem')

    return {response, body}
  }

  /**
   * Deletes a frame from a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete frame
   * @param boardId Unique identifier (ID) of the board from which you want to delete the frame.
   * @param itemId Unique identifier (ID) of the frame that you want to delete.
   */
  async deleteFrameItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/frames/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteFrameItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteFrameItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific frame on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get frame
   * @param boardId Unique identifier (ID) of the board that contains the frame that you want to retrieve
   * @param itemId Unique identifier (ID) of the frame that you want to retrieve.
   */
  async getFrameItem(boardId: string, itemId: string): Promise<{response: Response; body: FrameItem}> {
    const localVarPath = '/v2/boards/{board_id}/frames/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getFrameItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getFrameItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'FrameItem')

    return {response, body}
  }

  /**
   * Updates a frame on a board based on the data, style, or geometry properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update frame
   * @param boardId Unique identifier (ID) of the board where you want to update the frame.
   * @param itemId Unique identifier (ID) of the frame that you want to update.
   * @param frameUpdateRequest
   */
  async updateFrameItem(
    boardId: string,
    itemId: string,
    frameUpdateRequest: FrameUpdateRequest,
  ): Promise<{response: Response; body: FrameItem}> {
    const localVarPath = '/v2/boards/{board_id}/frames/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateFrameItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateFrameItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(frameUpdateRequest, 'FrameUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'FrameItem')

    return {response, body}
  }

  /**
   * Creates a new Miro user group in the organization. <br><br> Note: The displayName must be unique within the organization. The maximum length of the displayName is 60 characters; longer values are truncated. <br><br> You can optionally provide an initial list of members. Adding members follows the same rules as the add operation in Patch group. <br><br> To create an admin-restricted user group, set the adminRestricted attribute of the urn:miro:params:scim:schemas:extension:usergroup:1.0:Group extension to true.
   * @summary Create group
   * @param createGroupResource Payload to create a new Miro user group.
   */
  async createScimGroup(createGroupResource: CreateGroupResource): Promise<{response: Response; body: GroupResource}> {
    const localVarPath = '/Groups'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createGroupResource, 'CreateGroupResource')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResource')

    return {response, body}
  }

  /**
   * Deletes a single group (user group) from the organization.<br><br> Note: Deleting a Miro user group removes the group and its memberships only. It does NOT delete the member users or remove them from the organization.
   * @summary Delete group
   * @param id Group (user group) ID. A server-assigned, unique identifier for this Group (user group).
   */
  async deleteScimGroup(id: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/Groups/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteScimGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves a single Group resource.
   * @summary Get group
   * @param id A server-assigned, unique identifier for this Group (user group).
   * @param attributes A comma-separated list of attribute names to return in the response. &lt;br&gt;&lt;br&gt; Example attributes: id,displayName &lt;br&gt; Note&lt;/b&gt;: It is also possible to retrieve attributes within complex attributes. For example: members.display
   */
  async getGroup(
    id: string,
    query?: {
      attributes?: string
    },
  ): Promise<{response: Response; body: GroupResource}> {
    const localVarPath = '/Groups/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getGroup.')
    }

    if (query?.attributes !== undefined) {
      localVarQueryParameters.append('attributes', ObjectSerializer.serialize(query?.attributes, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResource')

    return {response, body}
  }

  /**
   * Retrieves the list of groups (user groups) in the organization.<br><br> Note: Along with groups (user groups), the users that are part of those groups (user groups) are also retrieved.
   * @summary List groups
   * @param attributes A comma-separated list of attribute names to return in the response. &lt;br&gt;&lt;br&gt; Example attributes: id,displayName &lt;br&gt; Note&lt;/b&gt;: It is also possible to fetch attributes within complex attributes, for Example: members.display.
   * @param filter You can request a subset of resources by specifying the filter query parameter containing a filter expression. Attribute names and attribute operators used in filters are not case sensitive. The filter parameter must contain at least one valid expression. Each expression must contain an attribute name followed by an attribute operator and an optional value. &lt;br&gt;eq &#x3D; equal&lt;br&gt; ne &#x3D; not equal&lt;br&gt; co &#x3D; contains&lt;br&gt; sw &#x3D; starts with&lt;br&gt; ew &#x3D; ends with&lt;br&gt; pr &#x3D; preset (has value)&lt;br&gt; gt &#x3D; greater than&lt;br&gt; ge &#x3D; greater than or equal to&lt;br&gt; lt &#x3D; less than&lt;br&gt; le &#x3D; less than or equal to&lt;br&gt; and &#x3D; Logical \&quot;and\&quot;&lt;br&gt; or &#x3D; Logical \&quot;or\&quot;&lt;br&gt; not &#x3D; \&quot;Not\&quot; function&lt;br&gt; () &#x3D; Precedence grouping &lt;br&gt;The value must be passed within parenthesis. &lt;br&gt;&lt;br&gt;For Example: displayName eq \&quot;Product Team\&quot; will fetch information related to the user group matching the display name \&quot;Product Team\&quot;. &lt;br&gt;Note&lt;/b&gt;: Filtering on complex attributes is not supported
   * @param startIndex Use startIndex in combination with count query parameters to receive paginated results. &lt;br&gt;&lt;br&gt; start index is 1-based. &lt;br&gt;&lt;br&gt; Example: startIndex&#x3D;1
   * @param count Specifies the maximum number of query results per page. &lt;br&gt;&lt;br&gt; Use count in combination with startIndex query parameters to receive paginated results. &lt;br&gt;&lt;br&gt; The count query parameter is set to 100 by default and the maximum value allowed for this parameter is 1000. &lt;br&gt;&lt;br&gt; Example: count&#x3D;12
   * @param sortBy Specifies the attribute whose value will be used to order the response. Example sortBy&#x3D;displayName
   * @param sortOrder Defines the order in which the \&#39;sortBy\&#39; parameter is applied. Example: sortOrder&#x3D;ascending
   */
  async listGroups(query?: {
    attributes?: string

    filter?: string

    startIndex?: number

    count?: number

    sortBy?: string

    sortOrder?: 'ascending' | 'descending'
  }): Promise<{response: Response; body: GroupListResponse}> {
    const localVarPath = '/Groups'
    let localVarQueryParameters = new URLSearchParams()

    if (query?.attributes !== undefined) {
      localVarQueryParameters.append('attributes', ObjectSerializer.serialize(query?.attributes, 'string'))
    }

    if (query?.filter !== undefined) {
      localVarQueryParameters.append('filter', ObjectSerializer.serialize(query?.filter, 'string'))
    }

    if (query?.startIndex !== undefined) {
      localVarQueryParameters.append('startIndex', ObjectSerializer.serialize(query?.startIndex, 'number'))
    }

    if (query?.count !== undefined) {
      localVarQueryParameters.append('count', ObjectSerializer.serialize(query?.count, 'number'))
    }

    if (query?.sortBy !== undefined) {
      localVarQueryParameters.append('sortBy', ObjectSerializer.serialize(query?.sortBy, 'string'))
    }

    if (query?.sortOrder !== undefined) {
      localVarQueryParameters.append(
        'sortOrder',
        ObjectSerializer.serialize(query?.sortOrder, "'ascending' | 'descending'"),
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupListResponse')

    return {response, body}
  }

  /**
   * Updates an existing group resource, i.e. a Miro user group, overwriting values for the specified attributes. Patch operation for group can be used to add, remove, or replace user group members and to update the display name of the group (user group). <br><br> To add a user to the group (user group), use the add operation. <br> To remove a user from a group (user group), use the remove operation. <br> To update the display name, use the replace operation. The maximum length of the displayName is 60 characters; longer values are truncated. <br> To change the admin-restricted setting, use the add or replace operation on the adminRestricted attribute of the urn:miro:params:scim:schemas:extension:usergroup:1.0:Group extension. <br><br> Note: Attributes that are not provided will remain unchanged. The patch operation only updates the fields provided. <br><br> User group members removal specifics: <br> For remove or replace operations, the user is removed from the user group only. This does not remove the user from any team or from the organization, does not transfer board ownership, and does not change the user license. There is no last-admin restriction for user groups. Removing a user who is not a member of the user group is a no-op. <br><br> Add user group members specifics: <br> All added members are reactivated or recreated if they were deactivated or deleted earlier, and their license is upgraded to FULL. On organizations with verified SAML domains, the email of the added user is confirmed. Adding a user that is already a member of the user group is a no-op. <br><br> External users specifics: <br> When adding existing users with the role ORGANIZATION_EXTERNAL_USER or ORGANIZATION_TEAM_GUEST_USER to a user group, we set FULL license and ORGANIZATION_INTERNAL_USER roles.
   * @summary Patch group
   * @param id Group (user group) ID. A server-assigned, unique identifier for this Group (user group).
   * @param patchGroupResource Payload to add, replace, remove members in the specified group (user group). &lt;br&gt;&lt;br&gt; The body of a PATCH request must contain the attribute &#x60;Operations&#x60; and its value is an array of one or more PATCH operations. Each PATCH operation object must have exactly one &#x60;op&#x60; member.
   * @param attributes A comma-separated list of attribute names to return in the response. &lt;br&gt;&lt;br&gt; Example attributes: id,displayName &lt;br&gt; It is also possible to fetch attributes within complex attributes, for Example: members.display
   */
  async patchGroup(
    id: string,
    patchGroupResource: PatchGroupResource,
    query?: {
      attributes?: string
    },
  ): Promise<{response: Response; body: GroupResource}> {
    const localVarPath = '/Groups/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling patchGroup.')
    }

    if (query?.attributes !== undefined) {
      localVarQueryParameters.append('attributes', ObjectSerializer.serialize(query?.attributes, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(patchGroupResource, 'PatchGroupResource')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResource')

    return {response, body}
  }

  /**
   * Creates a group of items on a board. The group is created with the items that are passed in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create group
   * @param boardId
   * @param group
   */
  async createGroup(boardId: string, group: Group): Promise<{response: Response; body: GroupResponseShort}> {
    const localVarPath = '/v2/boards/{board_id}/groups'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(group, 'Group')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResponseShort')

    return {response, body}
  }

  /**
   * Deletes a group from a board. All the items in the group are deleted along with the group.  <b>Note - this endpoint will delete items which are locked as well. </b> <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Deletes the group
   * @param boardId Unique identifier (ID) of the board.
   * @param groupId Unique identifier (ID) of the group.
   * @param deleteItems Indicates whether the items should be removed. Set to &#x60;true&#x60; to delete items in the group.
   */
  async deleteGroup(
    boardId: string,
    groupId: string,
    deleteItems: boolean,
  ): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/groups/{group_id}?'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling deleteGroup.')
    }

    // verify required parameter 'deleteItems' is not null or undefined
    if (deleteItems === null || deleteItems === undefined) {
      throw new Error('Required parameter deleteItems was null or undefined when calling deleteGroup.')
    }

    if (deleteItems !== undefined) {
      localVarQueryParameters.append('delete_items', ObjectSerializer.serialize(deleteItems, 'boolean'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Returns all the groups and the items of the respective groups within a specific board.<br/> This method returns results using a cursor-based approach. A cursor-paginated  method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request.<br/> For example, if you set the `limit` query parameter to `10` and the board  contains 20 items that are a part of a group, the first call will return information about the first 10 items in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get all groups on a board
   * @param boardId Unique identifier (ID) of the board.
   * @param limit The maximum number of items to return at one time, default is 10, maximum is 50.
   * @param cursor
   */
  async getAllGroups(
    boardId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: GetAllGroups200Response}> {
    const localVarPath = '/v2/boards/{board_id}/groups'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getAllGroups.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetAllGroups200Response')

    return {response, body}
  }

  /**
   * Returns a list of items in a specific group. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> per item ID
   * @summary Get a group by its ID
   * @param boardId Unique identifier (ID) of the board.
   * @param groupId Unique identifier (ID) of the group.
   */
  async getGroupById(boardId: string, groupId: string): Promise<{response: Response; body: GroupResponseShort}> {
    const localVarPath = '/v2/boards/{board_id}/groups/{group_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getGroupById.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling getGroupById.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResponseShort')

    return {response, body}
  }

  /**
   * Returns a list of items that are a part of any group, within a specific board.<br/> This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request.<br/> For example, if you set the `limit` query parameter to `10` and the board  contains 20 items that are a part of a group, the first call will return information about the first 10 items (not 10 groups) in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get items of a group by ID
   * @param boardId Unique identifier (ID) of the board.
   * @param groupItemId The ID of the group item to retrieve.
   * @param limit The maximum number of items to return at one time, default is 10, maximum is 50.
   * @param cursor
   */
  async getItemsByGroupId(
    boardId: string,
    groupItemId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: GetItemsByGroupId200Response}> {
    const localVarPath = '/v2/boards/{board_id}/groups/items'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getItemsByGroupId.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    // verify required parameter 'groupItemId' is not null or undefined
    if (groupItemId === null || groupItemId === undefined) {
      throw new Error('Required parameter groupItemId was null or undefined when calling getItemsByGroupId.')
    }

    if (groupItemId !== undefined) {
      localVarQueryParameters.append('group_item_id', ObjectSerializer.serialize(groupItemId, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetItemsByGroupId200Response')

    return {response, body}
  }

  /**
   * Ungroups items from a group.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Ungroup items
   * @param boardId Unique identifier (ID) of the board.
   * @param groupId Unique identifier (ID) of the group.
   * @param deleteItems Indicates whether the items should be removed. By default, false.
   */
  async unGroup(
    boardId: string,
    groupId: string,
    query?: {
      deleteItems?: boolean
    },
  ): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/groups/{group_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling unGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling unGroup.')
    }

    if (query?.deleteItems !== undefined) {
      localVarQueryParameters.append('delete_items', ObjectSerializer.serialize(query?.deleteItems, 'boolean'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * This endpoint updates an existing group by replacing it entirely with a new group.  When the update is made, the original group is completely replaced, and a new group ID is assigned. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Updates a group with new items
   * @param boardId Unique identifier (ID) of the board.
   * @param groupId Unique identifier (ID) of the group.
   * @param group
   */
  async updateGroup(
    boardId: string,
    groupId: string,
    group: Group,
  ): Promise<{response: Response; body: GroupResponseShort}> {
    const localVarPath = '/v2/boards/{board_id}/groups/{group_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling updateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(group, 'Group')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupResponseShort')

    return {response, body}
  }

  /**
   * Adds an image item to a board by specifying an image URL.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create image item using URL
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param imageCreateRequest
   */
  async createImageItemUsingUrl(
    boardId: string,
    imageCreateRequest: ImageCreateRequest,
  ): Promise<{response: Response; body: ImageItem}> {
    const localVarPath = '/v2/boards/{board_id}/images'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createImageItemUsingUrl.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(imageCreateRequest, 'ImageCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ImageItem')

    return {response, body}
  }

  /**
   * Deletes an image item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete image item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteImageItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/images/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteImageItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteImageItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific image item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get image item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getImageItem(boardId: string, itemId: string): Promise<{response: Response; body: ImageItem}> {
    const localVarPath = '/v2/boards/{board_id}/images/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getImageItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getImageItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ImageItem')

    return {response, body}
  }

  /**
   * Updates an image item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update image item using URL
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param imageUpdateRequest
   */
  async updateImageItemUsingUrl(
    boardId: string,
    itemId: string,
    imageUpdateRequest: ImageUpdateRequest,
  ): Promise<{response: Response; body: ImageItem}> {
    const localVarPath = '/v2/boards/{board_id}/images/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateImageItemUsingUrl.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateImageItemUsingUrl.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(imageUpdateRequest, 'ImageUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ImageItem')

    return {response, body}
  }

  /**
   * Adds an image item to a board by specifying a file from device.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create image item using file from device
   * @param boardIdPlatformFileUpload Unique identifier (ID) of the board where you want to create the item.
   * @param resource Select a file to upload. Maximum file size is 6 MB.
   * @param data
   */
  async createImageItemUsingLocalFile(
    boardIdPlatformFileUpload: string,
    resource: RequestFile,

    data?: UploadFileFromDeviceData,
  ): Promise<{response: Response; body: ImageItem}> {
    const localVarPath = '/v2/boards/{board_id_PlatformFileUpload}/images'.replace(
      '{' + 'board_id_PlatformFileUpload' + '}',
      encodeURIComponent(String(boardIdPlatformFileUpload)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformFileUpload' is not null or undefined
    if (boardIdPlatformFileUpload === null || boardIdPlatformFileUpload === undefined) {
      throw new Error(
        'Required parameter boardIdPlatformFileUpload was null or undefined when calling createImageItemUsingLocalFile.',
      )
    }

    const formData = new FormData()
    let extension = ''
    if (data) {
      formData.append('data', JSON.stringify(ObjectSerializer.serialize(data, 'UploadFileFromDeviceData')))
    }
    if (resource) {
      if ('createImageItemUsingLocalFile'.includes('Image')) {
        extension = '.png'
      } else if ('createImageItemUsingLocalFile'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('resource', resource, 'file' + extension)
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      formData,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ImageItem')

    return {response, body}
  }

  /**
   * Updates an image item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update image item using file from device
   * @param boardIdPlatformFileUpload Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param resource Select a file to upload. Maximum file size is 6 MB.
   * @param data
   */
  async updateImageItemUsingFileFromDevice(
    boardIdPlatformFileUpload: string,
    itemId: string,
    resource: RequestFile,

    data?: UploadFileFromDeviceData,
  ): Promise<{response: Response; body: ImageItem}> {
    const localVarPath = '/v2/boards/{board_id_PlatformFileUpload}/images/{item_id}'
      .replace('{' + 'board_id_PlatformFileUpload' + '}', encodeURIComponent(String(boardIdPlatformFileUpload)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformFileUpload' is not null or undefined
    if (boardIdPlatformFileUpload === null || boardIdPlatformFileUpload === undefined) {
      throw new Error(
        'Required parameter boardIdPlatformFileUpload was null or undefined when calling updateImageItemUsingFileFromDevice.',
      )
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error(
        'Required parameter itemId was null or undefined when calling updateImageItemUsingFileFromDevice.',
      )
    }

    const formData = new FormData()
    let extension = ''
    if (data) {
      formData.append('data', JSON.stringify(ObjectSerializer.serialize(data, 'UploadFileFromDeviceData')))
    }
    if (resource) {
      if ('updateImageItemUsingFileFromDevice'.includes('Image')) {
        extension = '.png'
      } else if ('updateImageItemUsingFileFromDevice'.includes('Document')) {
        extension = '.pdf'
      }
      formData.append('resource', resource, 'file' + extension)
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      formData,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ImageItem')

    return {response, body}
  }

  /**
   * Deletes an item from a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/items/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Deletes an item from a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteItemExperimental(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/items/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteItemExperimental.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteItemExperimental.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves a list of items for a specific board. You can retrieve all items on the board, a list of child items inside a parent item, or a list of specific types of items by specifying URL query parameter values.  This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request. For example, if you set the `limit` query parameter to `10` and the board contains 20 objects, the first call will return information about the first 10 objects in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get items on board
   * @param boardId Unique identifier (ID) of the board for which you want to retrieve the list of available items.
   * @param limit
   * @param type
   * @param cursor
   */
  async getItems(
    boardId: string,
    query?: {
      limit?: string

      type?:
        | 'text'
        | 'shape'
        | 'sticky_note'
        | 'image'
        | 'document'
        | 'card'
        | 'app_card'
        | 'preview'
        | 'frame'
        | 'embed'
        | 'doc_format'
        | 'data_table_format'

      cursor?: string
    },
  ): Promise<{response: Response; body: GenericItemCursorPaged}> {
    const localVarPath = '/v2/boards/{board_id}/items'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getItems.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.type !== undefined) {
      localVarQueryParameters.append(
        'type',
        ObjectSerializer.serialize(
          query?.type,
          "'text' | 'shape' | 'sticky_note' | 'image' | 'document' | 'card' | 'app_card' | 'preview' | 'frame' | 'embed' | 'doc_format' | 'data_table_format'",
        ),
      )
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItemCursorPaged')

    return {response, body}
  }

  /**
   * Retrieves a list of items within a specific frame. A frame is a parent item and all items within a frame are child items. This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request. For example, if you set the `limit` query parameter to `10` and the board contains 20 objects, the first call will return information about the first 10 objects in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get items within frame
   * @param boardIdPlatformContainers Unique identifier (ID) of the board that contains the frame for which you want to retrieve the list of available items.
   * @param parentItemId ID of the frame for which you want to retrieve the list of available items.
   * @param limit
   * @param type
   * @param cursor
   */
  async getItemsWithinFrame(
    boardIdPlatformContainers: string,
    parentItemId: string,
    query?: {
      limit?: string

      type?: string

      cursor?: string
    },
  ): Promise<{response: Response; body: GenericItemCursorPaged}> {
    const localVarPath = '/v2/boards/{board_id_PlatformContainers}/items'.replace(
      '{' + 'board_id_PlatformContainers' + '}',
      encodeURIComponent(String(boardIdPlatformContainers)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformContainers' is not null or undefined
    if (boardIdPlatformContainers === null || boardIdPlatformContainers === undefined) {
      throw new Error(
        'Required parameter boardIdPlatformContainers was null or undefined when calling getItemsWithinFrame.',
      )
    }

    // verify required parameter 'parentItemId' is not null or undefined
    if (parentItemId === null || parentItemId === undefined) {
      throw new Error('Required parameter parentItemId was null or undefined when calling getItemsWithinFrame.')
    }

    if (parentItemId !== undefined) {
      localVarQueryParameters.append('parent_item_id', ObjectSerializer.serialize(parentItemId, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.type !== undefined) {
      localVarQueryParameters.append('type', ObjectSerializer.serialize(query?.type, 'string'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItemCursorPaged')

    return {response, body}
  }

  /**
   * Retrieves information for a specific item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific item on board
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getSpecificItem(boardId: string, itemId: string): Promise<{response: Response; body: GenericItem}> {
    const localVarPath = '/v2/boards/{board_id}/items/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getSpecificItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getSpecificItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItem')

    return {response, body}
  }

  /**
   * Updates the position or the parent of an item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update item position or parent
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param genericItemUpdate
   */
  async updateItemPositionOrParent(
    boardId: string,
    itemId: string,
    genericItemUpdate: GenericItemUpdate,
  ): Promise<{response: Response; body: GenericItem}> {
    const localVarPath = '/v2/boards/{board_id}/items/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateItemPositionOrParent.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateItemPositionOrParent.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(genericItemUpdate, 'GenericItemUpdate')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GenericItem')

    return {response, body}
  }

  /**
   * Creating a case for legal hold is the first critical step in the eDiscovery process when litigation or an investigation is anticipated. One of the purposes of creating a case is that it acts as a container that allows admins to group multiple legal holds under one case. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/22120022370962-Create-a-case\" target=_blank>Help Center page on creating a case</a>. <br><br>This API creates a new case in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Create case
   * @param orgId The ID of the organization in which you want to create a new case.
   * @param caseRequest
   */
  async createCase(orgId: string, caseRequest: CaseRequest): Promise<{response: Response; body: CaseResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling createCase.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(caseRequest, 'CaseRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CaseResponse')

    return {response, body}
  }

  /**
   * After creating a case it is possible to add one or multiple legal holds to the case. Creating a legal hold involves identifying the relevant users associated with a case and applying the hold to prevent permanent deletion of content that those users own, co-own, create, edit or access. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/22120471564946-Add-a-legal-hold-to-a-case\" target=_blank>Help Center page on adding a legal hold to a case</a>. <br><br>This API creates a new legal hold in a case for an organization. Newly created legal holds could take up to 24 hours to be processed.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Create legal hold
   * @param orgId The ID of the organization in which you want to create a new legal hold.
   * @param caseId The ID of the case in which you want to create a new legal hold.
   * @param legalHoldRequest
   */
  async createLegalHold(
    orgId: string,
    caseId: string,
    legalHoldRequest: LegalHoldRequest,
  ): Promise<{response: Response; body: LegalHoldResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling createLegalHold.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling createLegalHold.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(legalHoldRequest, 'LegalHoldRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'LegalHoldResponse')

    return {response, body}
  }

  /**
   * Closing a case is the final stage in the eDiscovery process, marking the conclusion of a legal matter or investigation. You must ensure that all associated legal holds within the case are closed before closing the case. Closing a case will permanently delete it. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/22138936297746-Close-a-case\" target=_blank>Help Center page on closing a case</a>. <br><br>This API closes a case in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Close case
   * @param orgId The ID of the organization in which you want to close a case.
   * @param caseId The ID of the case you want to close.
   */
  async deleteCase(orgId: string, caseId: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling deleteCase.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling deleteCase.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Closing a legal hold is one of the final steps in the eDiscovery process once the litigation or investigation has concluded. This process involves releasing the Miro boards and custodians that were under legal hold, allowing the preserved boards to return to normal operations. Closing a legal hold will permanently delete it. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/21922521629330-Close-a-legal-hold\" target=_blank>Help Center page on closing a legal hold</a>. <br><br>This API closes a legal hold in a case for an organization. Once a legal hold is closed, it can take up to 24 hours to release the content items from the legal hold. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Close legal hold
   * @param orgId The ID of the organization in which you want to close a legal hold.
   * @param caseId The ID of the case in which you want to close a legal hold.
   * @param legalHoldId The ID of the legal hold you want to close.
   */
  async deleteLegalHold(orgId: string, caseId: string, legalHoldId: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds/{legal_hold_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
      .replace('{' + 'legal_hold_id' + '}', encodeURIComponent(String(legalHoldId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling deleteLegalHold.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling deleteLegalHold.')
    }
    // verify required parameter 'legalHoldId' is not null or undefined
    if (legalHoldId === null || legalHoldId === undefined) {
      throw new Error('Required parameter legalHoldId was null or undefined when calling deleteLegalHold.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Editing a case allows eDiscovery Admins to keep case details accurate and aligned with the evolving scope of a legal matter. As investigations progress, it may be necessary to update the case name or description to reflect changes in focus, terminology, or internal documentation standards. Since a case serves as the central container for one or more legal holds, keeping its information up to date helps ensure clarity, consistency, and easier navigation for all stakeholders involved in the legal process.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/docs/miro-rest-api-introduction#rate-limiting\">Level 3</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Edit case
   * @param orgId The ID of the organization for which you want to edit the case information.
   * @param caseId The ID of the case you want to edit.
   * @param caseRequest
   */
  async editCase(
    orgId: string,
    caseId: string,
    caseRequest: CaseRequest,
  ): Promise<{response: Response; body: CaseResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling editCase.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling editCase.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(caseRequest, 'CaseRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CaseResponse')

    return {response, body}
  }

  /**
   * Editing a legal hold allows eDiscovery Admins to adjust and refine ongoing legal preservation efforts as case requirements evolve. Whether new custodians are identified, additional Miro boards become relevant, or existing boards or users are no longer in scope, editing a legal hold ensures that the correct data remains preserved and defensible throughout the legal process. Admins can update the legal hold’s name or description and add or remove users and boards as needed. This flexibility supports dynamic legal workflows and ensures that preservation stays precise, up to date, and aligned with the scope of the legal matter—maintaining compliance while avoiding unnecessary data retention.<br/><br/>When a legal hold is edited, boards newly added to the hold will begin having their versions preserved from that point forward, boards or users removed from the hold will stop being preserved, and their versions will no longer be preserved as part of that legal hold, boards that remain under hold will continue to have all versions preserved, including any deletions that occur after the hold was applied. This approach ensures organizations can respond to legal demands with accuracy and accountability as a case evolves.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/docs/miro-rest-api-introduction#rate-limiting\">Level 3</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Edit legal hold
   * @param orgId The ID of the organization for which you want to edit the legal hold information.
   * @param caseId The ID of the case for which you want to edit the legal hold information.
   * @param legalHoldId The ID of the legal hold you want to edit.
   * @param legalHoldRequest
   */
  async editLegalHold(
    orgId: string,
    caseId: string,
    legalHoldId: string,
    legalHoldRequest: LegalHoldRequest,
  ): Promise<{response: Response; body: LegalHoldResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds/{legal_hold_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
      .replace('{' + 'legal_hold_id' + '}', encodeURIComponent(String(legalHoldId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling editLegalHold.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling editLegalHold.')
    }
    // verify required parameter 'legalHoldId' is not null or undefined
    if (legalHoldId === null || legalHoldId === undefined) {
      throw new Error('Required parameter legalHoldId was null or undefined when calling editLegalHold.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(legalHoldRequest, 'LegalHoldRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'LegalHoldResponse')

    return {response, body}
  }

  /**
   * Retrieves the list of eDiscovery cases in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get all cases
   * @param orgId The ID of the organization for which you want to retrieve the list of cases.
   * @param limit The maximum number of items in the result list.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async getAllCases(
    orgId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: PaginatedCaseResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getAllCases.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'PaginatedCaseResponse')

    return {response, body}
  }

  /**
   * Retrieves the list of all legal holds within a case for an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get all legal holds within a case
   * @param orgId The ID of the organization for which you want to retrieve the list of legal holds within a case.
   * @param caseId The ID of the case for which you want to retrieve the list of legal holds.
   * @param limit The maximum number of items in the result list.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async getAllLegalHolds(
    orgId: string,
    caseId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: PaginatedLegalHoldResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getAllLegalHolds.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling getAllLegalHolds.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'PaginatedLegalHoldResponse')

    return {response, body}
  }

  /**
   * Retrieves information about a case in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get case
   * @param orgId The ID of the organization for which you want to retrieve the case information.
   * @param caseId The ID of the case you want to retrieve.
   */
  async getCase(orgId: string, caseId: string): Promise<{response: Response; body: CaseResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getCase.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling getCase.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'CaseResponse')

    return {response, body}
  }

  /**
   * Retrieves information about a legal hold within a case for an organization. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get legal hold information
   * @param orgId The ID of the organization for which you want to retrieve the legal hold information.
   * @param caseId The ID of the case for which you want to retrieve the legal hold information.
   * @param legalHoldId The ID of the legal hold you want to retrieve.
   */
  async getLegalHold(
    orgId: string,
    caseId: string,
    legalHoldId: string,
  ): Promise<{response: Response; body: LegalHoldResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds/{legal_hold_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
      .replace('{' + 'legal_hold_id' + '}', encodeURIComponent(String(legalHoldId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getLegalHold.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling getLegalHold.')
    }
    // verify required parameter 'legalHoldId' is not null or undefined
    if (legalHoldId === null || legalHoldId === undefined) {
      throw new Error('Required parameter legalHoldId was null or undefined when calling getLegalHold.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'LegalHoldResponse')

    return {response, body}
  }

  /**
   * Once a legal hold is in place you can review or explore the preserved Miro boards to ensure that all relevant data is intact and ready for legal proceedings or investigations. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/22120628583570-Review-boards-under-legal-hold\" target=_blank>Help Center page on reviewing boards under legal hold</a>. <br><br>This API lists all content items under a specific legal hold in a case for an organization. Please verify that the legal hold is in \'ACTIVE\' state to guarantee that the legal hold has finished processing the full list of content items under hold. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get content items under legal hold
   * @param orgId The ID of the organization for which you want to retrieve the list of content items under hold.
   * @param caseId The ID of the case for which you want to retrieve the list of content items under hold.
   * @param legalHoldId The ID of the legal hold for which you want to retrieve the list of content items under hold.
   * @param limit The maximum number of items in the result list.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async getLegalHoldContentItems(
    orgId: string,
    caseId: string,
    legalHoldId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: PaginatedLegalHoldContentItemsResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/legal-holds/{legal_hold_id}/content-items'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
      .replace('{' + 'legal_hold_id' + '}', encodeURIComponent(String(legalHoldId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getLegalHoldContentItems.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling getLegalHoldContentItems.')
    }
    // verify required parameter 'legalHoldId' is not null or undefined
    if (legalHoldId === null || legalHoldId === undefined) {
      throw new Error('Required parameter legalHoldId was null or undefined when calling getLegalHoldContentItems.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'PaginatedLegalHoldContentItemsResponse')

    return {response, body}
  }

  /**
   * Retrieves board export jobs for a case.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organization:cases:management</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise Guard only</h3> <p>This API is available only for Enterprise plan users with the <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15699815402514-Enterprise-Guard-overview\">Enterprise Guard add-on</a>. You can only use this endpoint if you have both the Company Admin and <a target=_blank href=\"https://help.miro.com/hc/en-us/articles/15695755655954-Understand-admin-roles-and-their-privileges#01JARF6KM8ATNT6YDMGD7GMYJN\">eDiscovery Admin</a> roles.
   * @summary Get board export jobs of a case
   * @param orgId The ID of the organization for which you want to retrieve the list of export jobs within a case.
   * @param caseId The ID of the case for which you want to retrieve the list of export jobs.
   * @param limit The maximum number of items in the result list.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async getLegalHoldExportJobs(
    orgId: string,
    caseId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: PaginatedCaseExportJobsResponse}> {
    const localVarPath = '/v2/orgs/{org_id}/cases/{case_id}/export-jobs'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'case_id' + '}', encodeURIComponent(String(caseId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling getLegalHoldExportJobs.')
    }
    // verify required parameter 'caseId' is not null or undefined
    if (caseId === null || caseId === undefined) {
      throw new Error('Required parameter caseId was null or undefined when calling getLegalHoldExportJobs.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'PaginatedCaseExportJobsResponse')

    return {response, body}
  }

  /**
   * Adds a mind map node to a board. A root node is the starting point of a mind map. A node that is created under a root node is a child node. For information on mind maps, use cases, mind map structure, and more, see the <a href=\"https://developers.miro.com/docs/mind-maps\" target=_blank>Mind Map Overview</a> page. <br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/><br/> <b>Known limitations on node placement: </b> Currently, the create API supports explicit positions for nodes. This means that users can only place nodes based on the x, y coordinates provided in the position parameters. If the position is not provided in the request, nodes default to coordinates x=0, y=0, effectively placing them at the center of the board. <br /><br /><b>Upcoming changes:</b> We understand the importance of flexibility in node placement. We are actively working on implementing changes to support positioning nodes relative to their parent node as well. This enhancement offers a more dynamic and intuitive mind mapping experience. <br /><br />Additionally, we are actively working on providing the update API, further enhancing the functionality of mind map APIs.
   * @summary Create mind map node
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param mindmapCreateRequest
   */
  async createMindmapNodesExperimental(
    boardId: string,
    mindmapCreateRequest: MindmapCreateRequest,
  ): Promise<{response: Response; body: MindmapItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/mindmap_nodes'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createMindmapNodesExperimental.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(mindmapCreateRequest, 'MindmapCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'MindmapItem')

    return {response, body}
  }

  /**
   * Deletes a mind map node item and its child nodes from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete mind map node
   * @param boardId Unique identifier (ID) of the board from which you want to delete the mind map node.
   * @param itemId Unique identifier (ID) of the mind map node that you want to delete.
   */
  async deleteMindmapNodeExperimental(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/mindmap_nodes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteMindmapNodeExperimental.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteMindmapNodeExperimental.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific mind map node on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get specific mind map node
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a mind map node.
   * @param itemId Unique identifier (ID) of the mind map node that you want to retrieve.
   */
  async getMindmapNodeExperimental(boardId: string, itemId: string): Promise<{response: Response; body: MindmapItem}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/mindmap_nodes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getMindmapNodeExperimental.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getMindmapNodeExperimental.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'MindmapItem')

    return {response, body}
  }

  /**
   * Retrieves a list of mind map nodes for a specific board.  This method returns results using a cursor-based approach. A cursor-paginated method returns a portion of the total set of results based on the limit specified and a cursor that points to the next portion of the results. To retrieve the next portion of the collection, on your next call to the same method, set the `cursor` parameter equal to the `cursor` value you received in the response of the previous request. For example, if you set the `limit` query parameter to `10` and the board contains 20 objects, the first call will return information about the first 10 objects in the response along with a cursor parameter and value. In this example, let\'s say the cursor parameter value returned in the response is `foo`. If you want to retrieve the next set of objects, on your next call to the same method, set the cursor parameter value to `foo`.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Get mind map nodes
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve mind map nodes.
   * @param limit Maximum number of results returned
   * @param cursor Points to the next portion of the results set
   */
  async getMindmapNodesExperimental(
    boardId: string,
    query?: {
      limit?: string

      cursor?: string
    },
  ): Promise<{response: Response; body: MindmapCursorPaged}> {
    const localVarPath = '/v2-experimental/boards/{board_id}/mindmap_nodes'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getMindmapNodesExperimental.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'MindmapCursorPaged')

    return {response, body}
  }

  /**
   * Exchange the authorization code returned to your redirect URI for an access token and a refresh token.
   * @summary Step 3: Exchange authorization code with access token
   * @param grantType Always set the value for this parameter to &#x60;authorization_code&#x60;.
   * @param clientId The Client ID of the app that is requesting user authorization.
   * @param clientSecret App client secret. **The client secret must be kept confidential.**
   * @param code Paste the authorization code that was provided as the &#x60;code&#x60; parameter value in the redirect URI.
   * @param redirectUri Paste the redirect URI. The URI must match the original redirect URI that was used when requesting the authorization (including the trailing slash).
   */
  async exchangeAuthorizationCodeWithAccessToken(
    grantType: string,
    clientId: string,
    clientSecret: string,
    code: string,
    redirectUri: string,
  ): Promise<{response: Response; body: AccessTokenResponse}> {
    const localVarPath = '/v1/oauth/token'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'grantType' is not null or undefined
    if (grantType === null || grantType === undefined) {
      throw new Error(
        'Required parameter grantType was null or undefined when calling exchangeAuthorizationCodeWithAccessToken.',
      )
    }

    if (grantType !== undefined) {
      localVarQueryParameters.append('grant_type', ObjectSerializer.serialize(grantType, 'string'))
    }

    // verify required parameter 'clientId' is not null or undefined
    if (clientId === null || clientId === undefined) {
      throw new Error(
        'Required parameter clientId was null or undefined when calling exchangeAuthorizationCodeWithAccessToken.',
      )
    }

    if (clientId !== undefined) {
      localVarQueryParameters.append('client_id', ObjectSerializer.serialize(clientId, 'string'))
    }

    // verify required parameter 'clientSecret' is not null or undefined
    if (clientSecret === null || clientSecret === undefined) {
      throw new Error(
        'Required parameter clientSecret was null or undefined when calling exchangeAuthorizationCodeWithAccessToken.',
      )
    }

    if (clientSecret !== undefined) {
      localVarQueryParameters.append('client_secret', ObjectSerializer.serialize(clientSecret, 'string'))
    }

    // verify required parameter 'code' is not null or undefined
    if (code === null || code === undefined) {
      throw new Error(
        'Required parameter code was null or undefined when calling exchangeAuthorizationCodeWithAccessToken.',
      )
    }

    if (code !== undefined) {
      localVarQueryParameters.append('code', ObjectSerializer.serialize(code, 'string'))
    }

    // verify required parameter 'redirectUri' is not null or undefined
    if (redirectUri === null || redirectUri === undefined) {
      throw new Error(
        'Required parameter redirectUri was null or undefined when calling exchangeAuthorizationCodeWithAccessToken.',
      )
    }

    if (redirectUri !== undefined) {
      localVarQueryParameters.append('redirect_uri', ObjectSerializer.serialize(redirectUri, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'AccessTokenResponse')

    return {response, body}
  }

  /**
   * Get information about an access token, such as the token type, scopes, team, user, token creation date and time, and the user who created the token.
   * @summary Get access token context
   */
  async getAccessTokenContext(): Promise<{response: Response; body: TokenContext}> {
    const localVarPath = '/v1/oauth-token'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TokenContext')

    return {response, body}
  }

  /**
   * <p><b>Please use the new revoke endpoint <code>/v2/oauth/revoke</code>. This endpoint is considered vulnerable and deprecated because the access token is passed publicly in the URL.</b></p> Revoke the current access token. Revoking an access token means that the access token will no longer work. When an access token is revoked, the refresh token is also revoked and no longer valid. This does not uninstall the application for the user.
   * @summary Revoke token (v1)
   * @param accessToken Paste the access token that you want to revoke.
   */
  async revokeToken(accessToken: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v1/oauth/revoke'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'accessToken' is not null or undefined
    if (accessToken === null || accessToken === undefined) {
      throw new Error('Required parameter accessToken was null or undefined when calling revokeToken.')
    }

    if (accessToken !== undefined) {
      localVarQueryParameters.append('access_token', ObjectSerializer.serialize(accessToken, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Revoke the current access token. Revoking an access token means that the access token will no longer work. When an access token is revoked, the refresh token is also revoked and no longer valid. This does not uninstall the application for the user.
   * @summary Revoke token (v2)
   * @param revokeTokenRequest
   */
  async revokeTokenV2(revokeTokenRequest: RevokeTokenRequest): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/oauth/revoke'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(revokeTokenRequest, 'RevokeTokenRequest')),

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information to embed a Miro board as a [live embed](doc:oembed-live-embed).
   * @summary Get oEmbed data
   * @param url The URL pointing to the resource to return as oEmbed data. Currently, it supports only URLs pointing to Miro boards.
   * @param format Specifies the return format of the response. It complies with the [oEmbed standard](https://oembed.com/). Allowed formats: either \&quot;json\&quot;, or \&quot;xml\&quot;.
   * @param referrer The URL pointing to the source of the request. Service providers such as Embedly use it to forward the initial site that triggered the oEmbed request.
   * @param maxwidth The maximum width available to the embed, in pixels.
   * @param maxheight The maximum height available to the embed, in pixels.
   */
  async getEmbedData(
    url: string,
    query?: {
      format?: 'json' | 'xml'

      referrer?: string

      maxwidth?: number

      maxheight?: number
    },
  ): Promise<{response: Response; body: OEmbedData}> {
    const localVarPath = '/oembed'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'url' is not null or undefined
    if (url === null || url === undefined) {
      throw new Error('Required parameter url was null or undefined when calling getEmbedData.')
    }

    if (url !== undefined) {
      localVarQueryParameters.append('url', ObjectSerializer.serialize(url, 'string'))
    }

    if (query?.format !== undefined) {
      localVarQueryParameters.append('format', ObjectSerializer.serialize(query?.format, "'json' | 'xml'"))
    }

    if (query?.referrer !== undefined) {
      localVarQueryParameters.append('referrer', ObjectSerializer.serialize(query?.referrer, 'string'))
    }

    if (query?.maxwidth !== undefined) {
      localVarQueryParameters.append('maxwidth', ObjectSerializer.serialize(query?.maxwidth, 'number'))
    }

    if (query?.maxheight !== undefined) {
      localVarQueryParameters.append('maxheight', ObjectSerializer.serialize(query?.maxheight, 'number'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'OEmbedData')

    return {response, body}
  }

  /**
   * Retrieves organization member information for an existing organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get organization member
   * @param orgId id of the organization
   * @param memberId id of the organization member
   */
  async enterpriseGetOrganizationMember(
    orgId: string,
    memberId: string,
  ): Promise<{response: Response; body: OrganizationMember}> {
    const localVarPath = '/v2/orgs/{org_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetOrganizationMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseGetOrganizationMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'OrganizationMember')

    return {response, body}
  }

  /**
   * Retrieves organization members based on the organization ID and the cursor, or based on the user emails provided in the request.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get organization members
   * @param orgId id of the organization
   * @param emails
   * @param role
   * @param license
   * @param active
   * @param cursor
   * @param limit
   */
  async enterpriseGetOrganizationMembers(
    orgId: string,
    query?: {
      emails?: string

      role?:
        | 'organization_internal_admin'
        | 'organization_internal_user'
        | 'organization_external_user'
        | 'organization_team_guest_user'
        | 'unknown'

      license?:
        | 'advanced'
        | 'standard'
        | 'basic'
        | 'full'
        | 'occasional'
        | 'free'
        | 'free_restricted'
        | 'full_trial'
        | 'unknown'

      active?: boolean

      cursor?: string

      limit?: number
    },
  ): Promise<{response: Response; body: EnterpriseGetOrganizationMembers200Response}> {
    const localVarPath = '/v2/orgs/{org_id}/members'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetOrganizationMembers.')
    }

    if (query?.emails !== undefined) {
      localVarQueryParameters.append('emails', ObjectSerializer.serialize(query?.emails, 'string'))
    }

    if (query?.role !== undefined) {
      localVarQueryParameters.append(
        'role',
        ObjectSerializer.serialize(
          query?.role,
          "'organization_internal_admin' | 'organization_internal_user' | 'organization_external_user' | 'organization_team_guest_user' | 'unknown'",
        ),
      )
    }

    if (query?.license !== undefined) {
      localVarQueryParameters.append(
        'license',
        ObjectSerializer.serialize(
          query?.license,
          "'advanced' | 'standard' | 'basic' | 'full' | 'occasional' | 'free' | 'free_restricted' | 'full_trial' | 'unknown'",
        ),
      )
    }

    if (query?.active !== undefined) {
      localVarQueryParameters.append('active', ObjectSerializer.serialize(query?.active, 'boolean'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'EnterpriseGetOrganizationMembers200Response')

    return {response, body}
  }

  /**
   * Retrieves organization information.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get organization info
   * @param orgId id of the organization
   */
  async enterpriseGetOrganization(orgId: string): Promise<{response: Response; body: Organization}> {
    const localVarPath = '/v2/orgs/{org_id}'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetOrganization.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Organization')

    return {response, body}
  }

  /**
   * Add a Miro user to a project.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Add member in a project
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project to which you want to add a user.
   * @param addProjectMemberRequest
   */
  async enterpriseAddProjectMember(
    orgId: string,
    teamId: string,
    projectId: string,
    addProjectMemberRequest: AddProjectMemberRequest,
  ): Promise<{response: Response; body: ProjectMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseAddProjectMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseAddProjectMember.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseAddProjectMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(addProjectMemberRequest, 'AddProjectMemberRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectMember')

    return {response, body}
  }

  /**
   * Remove a member from a project. The user remains in the team even after the member is removed from a project.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Remove project member
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project from which you want to remove a member.
   * @param memberId The ID of the member that you want to remove from a project.
   */
  async enterpriseDeleteProjectMember(
    orgId: string,
    teamId: string,
    projectId: string,
    memberId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteProjectMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseDeleteProjectMember.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseDeleteProjectMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseDeleteProjectMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information for a specific project member.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get project member
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project from which you want to retrieve specific member information.
   * @param memberId The ID of the member for which you want to retrieve information.
   */
  async enterpriseGetProjectMember(
    orgId: string,
    teamId: string,
    projectId: string,
    memberId: string,
  ): Promise<{response: Response; body: ProjectMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetProjectMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetProjectMember.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseGetProjectMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseGetProjectMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectMember')

    return {response, body}
  }

  /**
   * Retrieves the list of members for a specific project.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List of project members
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project for which you want to retrieve the list of members.
   * @param limit The maximum number of results to return per call. If the number of project members in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async enterpriseGetProjectMembers(
    orgId: string,
    teamId: string,
    projectId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: ProjectMemberPage}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetProjectMembers.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetProjectMembers.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseGetProjectMembers.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectMemberPage')

    return {response, body}
  }

  /**
   * Updates details of a project member, such as the member\'s role.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update project member
   * @param orgId The ID of the organization to which the project member belongs.
   * @param teamId The ID of the team to which the project member belongs.
   * @param projectId The ID of a Project.
   * @param memberId The ID of the member whose details you want to update.
   * @param updateProjectMemberRequest
   */
  async enterpriseUpdateProjectMember(
    orgId: string,
    teamId: string,
    projectId: string,
    memberId: string,
    updateProjectMemberRequest: UpdateProjectMemberRequest,
  ): Promise<{response: Response; body: ProjectMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateProjectMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateProjectMember.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseUpdateProjectMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseUpdateProjectMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateProjectMemberRequest, 'UpdateProjectMemberRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectMember')

    return {response, body}
  }

  /**
   * Retrieves the project settings.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get project settings
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project for which you want to retrieve the project settings.
   */
  async enterpriseGetProjectSettings(
    orgId: string,
    teamId: string,
    projectId: string,
  ): Promise<{response: Response; body: ProjectSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetProjectSettings.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetProjectSettings.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseGetProjectSettings.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectSettings')

    return {response, body}
  }

  /**
   * Updates the settings of a project.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update project settings
   * @param orgId The ID of the organization to which the project belongs.
   * @param teamId The ID of the team to which the project belongs.
   * @param projectId The ID of the project whose settings you want to update.
   * @param updateProjectSettingsRequest
   */
  async enterpriseUpdateProjectSettings(
    orgId: string,
    teamId: string,
    projectId: string,
    updateProjectSettingsRequest: UpdateProjectSettingsRequest,
  ): Promise<{response: Response; body: ProjectSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}/settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateProjectSettings.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateProjectSettings.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error(
        'Required parameter projectId was null or undefined when calling enterpriseUpdateProjectSettings.',
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateProjectSettingsRequest, 'UpdateProjectSettingsRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectSettings')

    return {response, body}
  }

  /**
   * Projects are essentially folders of boards with the option to manage user access for a smaller group of people within a team. Projects are here to help you organize your boards and make them easier to find and share. In other words, a project is a group of boards that you can share with your teammates all at once. For more information, see our <a href=\"https://help.miro.com/hc/en-us/articles/360018262033-Projects\" target=_blank>Help Center page on Projects</a>. <br><br>This API creates a new project in an existing team of an organization.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create project
   * @param orgId The ID of the organization within which you you want to create a project.
   * @param teamId The ID of the team within which you you want to create a project.
   * @param createProjectRequest
   */
  async enterpriseCreateProject(
    orgId: string,
    teamId: string,
    createProjectRequest: CreateProjectRequest,
  ): Promise<{response: Response; body: Project}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseCreateProject.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseCreateProject.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createProjectRequest, 'CreateProjectRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Project')

    return {response, body}
  }

  /**
   * Deletes a project. After a project is deleted, all boards and users that belong to the project remain in the team.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete project
   * @param orgId The ID of the organization from which you want to delete a project.
   * @param teamId The ID of the team from which you want to delete a project.
   * @param projectId The ID of the project that you want to delete.
   */
  async enterpriseDeleteProject(
    orgId: string,
    teamId: string,
    projectId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteProject.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseDeleteProject.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseDeleteProject.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves project information, such as a name for an existing project.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get project
   * @param orgId The ID of the organization from which you want to retrieve the project information.
   * @param teamId The ID of the team from which you want to retrieve the project information.
   * @param projectId The ID of the project for which you want to retrieve the information.
   */
  async enterpriseGetProject(
    orgId: string,
    teamId: string,
    projectId: string,
  ): Promise<{response: Response; body: Project}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetProject.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetProject.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseGetProject.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Project')

    return {response, body}
  }

  /**
   * Retrieves the list of projects in an existing team of an organization. You can retrieve all projects, including all private projects (projects that haven\'t been specifically shared with you) by enabling Content Admin permissions. To enable Content Admin permissions, see [Content Admin permissions for Company Admins](https://help.miro.com/hc/en-us/articles/360012777280-Content-Admin-permissions-for-Company-Admins).<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List of projects
   * @param orgId The ID of the organization from which you want to retrieve the list of available projects.
   * @param teamId The ID of the team from which you want to retrieve the list of available projects.
   * @param limit The maximum number of results to return per call. If the number of projects in the response is greater than the limit specified, the response returns the cursor parameter with a value.
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   */
  async enterpriseGetProjects(
    orgId: string,
    teamId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: ProjectPage}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetProjects.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetProjects.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectPage')

    return {response, body}
  }

  /**
   * Update information about a project, such as the project name.<h4>Note</h4> <em>Projects</em> have been renamed to <em>Spaces</em>, and the terms can be used interchangeably.<h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update project
   * @param orgId The ID of an Organization.
   * @param teamId The ID of a Team.
   * @param projectId The ID of a Project.
   * @param updateProjectRequest
   */
  async enterpriseUpdateProject(
    orgId: string,
    teamId: string,
    projectId: string,
    updateProjectRequest: UpdateProjectRequest,
  ): Promise<{response: Response; body: Project}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/projects/{project_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateProject.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateProject.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseUpdateProject.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateProjectRequest, 'UpdateProjectRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Project')

    return {response, body}
  }

  /**
   * Reset all sessions of a user.  Admins can now take immediate action to restrict user access to company data in case of security concerns. Calling this API ends all active Miro sessions across devices for a particular user, requiring the user to sign in again. This is useful in situations where a user leaves the company, their credentials are compromised, or there\'s suspicious activity on their account.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>sessions:delete</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Reset all sessions of a user
   * @param email Email ID of the user whose sessions you want to reset. Note that this user will be signed out from all devices.
   */
  async enterprisePostUserSessionsReset(email: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/sessions/reset_all'
    let localVarQueryParameters = new URLSearchParams()

    // verify required parameter 'email' is not null or undefined
    if (email === null || email === undefined) {
      throw new Error('Required parameter email was null or undefined when calling enterprisePostUserSessionsReset.')
    }

    if (email !== undefined) {
      localVarQueryParameters.append('email', ObjectSerializer.serialize(email, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Adds a shape item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create shape item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param shapeCreateRequest
   */
  async createShapeItem(
    boardId: string,
    shapeCreateRequest: ShapeCreateRequest,
  ): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2/boards/{board_id}/shapes'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createShapeItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(shapeCreateRequest, 'ShapeCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Deletes a shape item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete shape item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteShapeItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteShapeItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteShapeItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific shape item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get shape item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getShapeItem(boardId: string, itemId: string): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getShapeItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getShapeItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Updates a shape item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update shape item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param shapeUpdateRequest
   */
  async updateShapeItem(
    boardId: string,
    itemId: string,
    shapeUpdateRequest: ShapeUpdateRequest,
  ): Promise<{response: Response; body: ShapeItem}> {
    const localVarPath = '/v2/boards/{board_id}/shapes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateShapeItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateShapeItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(shapeUpdateRequest, 'ShapeUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ShapeItem')

    return {response, body}
  }

  /**
   * Shares a board with user groups with a specified role. Updates the role if already shared.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a><br/> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create board user group assignments
   * @param orgId The ID of an organization.
   * @param boardId The ID of the board.
   * @param createBoardUserGroupsRequest
   */
  async enterpriseBoardsCreateGroup(
    orgId: string,
    boardId: string,
    createBoardUserGroupsRequest: CreateBoardUserGroupsRequest,
  ): Promise<{response: Response; body: BoardUserGroup}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/{board_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardsCreateGroup.')
    }
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling enterpriseBoardsCreateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createBoardUserGroupsRequest, 'CreateBoardUserGroupsRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardUserGroup')

    return {response, body}
  }

  /**
   * Removes a user group from the specified board.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete board user group assignment
   * @param orgId The ID of an organization.
   * @param boardId The ID of the board.
   * @param groupId The ID of a user group.
   */
  async enterpriseBoardsDeleteGroups(
    orgId: string,
    boardId: string,
    groupId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/{board_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardsDeleteGroups.')
    }
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling enterpriseBoardsDeleteGroups.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseBoardsDeleteGroups.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information about user groups invited to the specified board.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get board user group assignments
   * @param orgId The ID of an organization.
   * @param boardId The ID of the board.
   * @param limit The maximum number of user groups in the result list.
   * @param cursor A representation of the position of a user group in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseBoardsGetGroups(
    orgId: string,
    boardId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: BoardUserGroupsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/boards/{board_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseBoardsGetGroups.')
    }
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling enterpriseBoardsGetGroups.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'BoardUserGroupsPage')

    return {response, body}
  }

  /**
   * Shares a project with user groups with a specified role. Updates the role if already shared.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a><br/> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create project user group assignments
   * @param orgId The ID of an organization.
   * @param projectId The ID of the project.
   * @param createProjectUserGroupsRequest
   */
  async enterpriseProjectCreateGroup(
    orgId: string,
    projectId: string,
    createProjectUserGroupsRequest: CreateProjectUserGroupsRequest,
  ): Promise<{response: Response; body: ProjectUserGroup}> {
    const localVarPath = '/v2/orgs/{org_id}/projects/{project_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseProjectCreateGroup.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseProjectCreateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createProjectUserGroupsRequest, 'CreateProjectUserGroupsRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectUserGroup')

    return {response, body}
  }

  /**
   * Removes a user group from the specified project.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete project user group assignment
   * @param orgId The ID of an organization.
   * @param projectId The ID of the project.
   * @param groupId The ID of a user group.
   */
  async enterpriseProjectDeleteGroups(
    orgId: string,
    projectId: string,
    groupId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/projects/{project_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseProjectDeleteGroups.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseProjectDeleteGroups.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseProjectDeleteGroups.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information about user groups invited to the specified project.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>projects:read</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get project user group assignments
   * @param orgId The ID of an organization.
   * @param projectId The ID of the project.
   * @param limit The maximum number of user groups in the result list.
   * @param cursor A representation of the position of a user group in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseProjectsGetGroups(
    orgId: string,
    projectId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: ProjectUserGroupsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/projects/{project_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'project_id' + '}', encodeURIComponent(String(projectId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseProjectsGetGroups.')
    }
    // verify required parameter 'projectId' is not null or undefined
    if (projectId === null || projectId === undefined) {
      throw new Error('Required parameter projectId was null or undefined when calling enterpriseProjectsGetGroups.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ProjectUserGroupsPage')

    return {response, body}
  }

  /**
   * Adds a sticky note item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create sticky note item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param stickyNoteCreateRequest
   */
  async createStickyNoteItem(
    boardId: string,
    stickyNoteCreateRequest: StickyNoteCreateRequest,
  ): Promise<{response: Response; body: StickyNoteItem}> {
    const localVarPath = '/v2/boards/{board_id}/sticky_notes'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createStickyNoteItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(stickyNoteCreateRequest, 'StickyNoteCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'StickyNoteItem')

    return {response, body}
  }

  /**
   * Deletes a sticky note item from the board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete sticky note item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteStickyNoteItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/sticky_notes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteStickyNoteItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteStickyNoteItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific sticky note item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get sticky note item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getStickyNoteItem(boardId: string, itemId: string): Promise<{response: Response; body: StickyNoteItem}> {
    const localVarPath = '/v2/boards/{board_id}/sticky_notes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getStickyNoteItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getStickyNoteItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'StickyNoteItem')

    return {response, body}
  }

  /**
   * Updates a sticky note item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update sticky note item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param stickyNoteUpdateRequest
   */
  async updateStickyNoteItem(
    boardId: string,
    itemId: string,
    stickyNoteUpdateRequest: StickyNoteUpdateRequest,
  ): Promise<{response: Response; body: StickyNoteItem}> {
    const localVarPath = '/v2/boards/{board_id}/sticky_notes/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateStickyNoteItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateStickyNoteItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(stickyNoteUpdateRequest, 'StickyNoteUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'StickyNoteItem')

    return {response, body}
  }

  /**
   * Attach an existing tag to the specified item. Card and sticky note items can have up to 8 tags. <br><blockquote><strong>Note:</strong> Updates to tags made via the REST API  will not be reflected on the board in realtime. To see REST API updates to tags on a board,  you need to refresh the board. This applies to the following endpoints:   [Remove tag from item](https://developers.miro.com/reference/remove-tag-from-item),  [Update tag](https://developers.miro.com/reference/update-tag),  [Delete tag](https://developers.miro.com/reference/delete-tag).</blockquote><br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Attach tag to item
   * @param boardIdPlatformTags Unique identifier (ID) of the board with the item that you want to add a tag to.
   * @param itemId Unique identifier (ID) of the item to which you want to add a tag.
   * @param tagId Unique identifier (ID) of the tag you want to add to the item.
   */
  async attachTagToItem(
    boardIdPlatformTags: string,
    itemId: string,
    tagId: string,
  ): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id_PlatformTags}/items/{item_id}'
      .replace('{' + 'board_id_PlatformTags' + '}', encodeURIComponent(String(boardIdPlatformTags)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformTags' is not null or undefined
    if (boardIdPlatformTags === null || boardIdPlatformTags === undefined) {
      throw new Error('Required parameter boardIdPlatformTags was null or undefined when calling attachTagToItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling attachTagToItem.')
    }

    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling attachTagToItem.')
    }

    if (tagId !== undefined) {
      localVarQueryParameters.append('tag_id', ObjectSerializer.serialize(tagId, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Creates a tag on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Create tag
   * @param boardId Unique identifier (ID) of the board where you want to create the tag.
   * @param tagCreateRequest
   */
  async createTag(
    boardId: string,
    tagCreateRequest: TagCreateRequest,
  ): Promise<{response: Response; body: TagWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/tags'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createTag.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(tagCreateRequest, 'TagCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TagWithLinks')

    return {response, body}
  }

  /**
   * Deletes the specified tag from the board. The tag is also removed from all cards and sticky notes on the board. <br><blockquote><strong>Note:</strong> Updates to tags made via the REST API  will not be reflected on the board in realtime. To see REST API updates to tags on a board,  you need to refresh the board. This applies to the following endpoints:  [Attach tag to item](https://developers.miro.com/reference/attach-tag-to-item),  [Remove tag from item](https://developers.miro.com/reference/remove-tag-from-item),  [Update tag](https://developers.miro.com/reference/update-tag).</blockquote><br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Delete tag
   * @param boardId Unique identifier (ID) of the board where you want to delete a specific tag.
   * @param tagId Unique identifier (ID) of the tag that you want to delete.
   */
  async deleteTag(boardId: string, tagId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/tags/{tag_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'tag_id' + '}', encodeURIComponent(String(tagId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteTag.')
    }
    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling deleteTag.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves all the items that have the specified tag.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get items by tag
   * @param boardIdPlatformTags Unique identifier (ID) of the board where you want to retrieve a specific tag.
   * @param tagId Unique identifier (ID) of the tag that you want to retrieve.
   * @param limit
   * @param offset
   */
  async getItemsByTag(
    boardIdPlatformTags: string,
    tagId: string,
    query?: {
      limit?: string

      offset?: string
    },
  ): Promise<{response: Response; body: ItemPagedResponse}> {
    const localVarPath = '/v2/boards/{board_id_PlatformTags}/items'.replace(
      '{' + 'board_id_PlatformTags' + '}',
      encodeURIComponent(String(boardIdPlatformTags)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformTags' is not null or undefined
    if (boardIdPlatformTags === null || boardIdPlatformTags === undefined) {
      throw new Error('Required parameter boardIdPlatformTags was null or undefined when calling getItemsByTag.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.offset !== undefined) {
      localVarQueryParameters.append('offset', ObjectSerializer.serialize(query?.offset, 'string'))
    }

    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling getItemsByTag.')
    }

    if (tagId !== undefined) {
      localVarQueryParameters.append('tag_id', ObjectSerializer.serialize(tagId, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'ItemPagedResponse')

    return {response, body}
  }

  /**
   * Retrieves information for a specific tag.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get tag
   * @param boardId Unique identifier (ID) of the board where you want to retrieve a specific tag.
   * @param tagId Unique identifier (ID) of the tag that you want to retrieve.
   */
  async getTag(boardId: string, tagId: string): Promise<{response: Response; body: TagWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/tags/{tag_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'tag_id' + '}', encodeURIComponent(String(tagId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getTag.')
    }
    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling getTag.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TagWithLinks')

    return {response, body}
  }

  /**
   * Retrieves all the tags from the specified board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get tags from board
   * @param boardId Unique identifier (ID) of the board whose tags you want to retrieve.
   * @param limit
   * @param offset
   */
  async getTagsFromBoard(
    boardId: string,
    query?: {
      limit?: string

      offset?: string
    },
  ): Promise<{response: Response; body: TagsPagedResponse}> {
    const localVarPath = '/v2/boards/{board_id}/tags'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getTagsFromBoard.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'string'))
    }

    if (query?.offset !== undefined) {
      localVarQueryParameters.append('offset', ObjectSerializer.serialize(query?.offset, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TagsPagedResponse')

    return {response, body}
  }

  /**
   * Retrieves all the tags from the specified item.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get tags from item
   * @param boardId Unique identifier (ID) of the board with the item whose tags you want to retrieve.
   * @param itemId Unique identifier (ID) of the item whose tags you want to retrieve.
   */
  async getTagsFromItem(boardId: string, itemId: string): Promise<{response: Response; body: GetTagsResponse}> {
    const localVarPath = '/v2/boards/{board_id}/items/{item_id}/tags'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getTagsFromItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getTagsFromItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GetTagsResponse')

    return {response, body}
  }

  /**
   * Removes the specified tag from the specified item. The tag still exists on the board. <br><blockquote><strong>Note:</strong> Updates to tags made via the REST API  will not be reflected on the board in realtime. To see REST API updates to tags on a board,  you need to refresh the board. This applies to the following endpoints:  [Attach tag to item](https://developers.miro.com/reference/attach-tag-to-item),   [Update tag](https://developers.miro.com/reference/update-tag),  [Delete tag](https://developers.miro.com/reference/delete-tag).</blockquote><br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Remove tag from item
   * @param boardIdPlatformTags Unique identifier (ID) of the board with the item that you want to remove a tag from.
   * @param itemId Unique identifier (ID) of the item that you want to remove the tag from.
   * @param tagId Unique identifier (ID) of the tag that you want to remove from the item.
   */
  async removeTagFromItem(
    boardIdPlatformTags: string,
    itemId: string,
    tagId: string,
  ): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id_PlatformTags}/items/{item_id}'
      .replace('{' + 'board_id_PlatformTags' + '}', encodeURIComponent(String(boardIdPlatformTags)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardIdPlatformTags' is not null or undefined
    if (boardIdPlatformTags === null || boardIdPlatformTags === undefined) {
      throw new Error('Required parameter boardIdPlatformTags was null or undefined when calling removeTagFromItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling removeTagFromItem.')
    }

    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling removeTagFromItem.')
    }

    if (tagId !== undefined) {
      localVarQueryParameters.append('tag_id', ObjectSerializer.serialize(tagId, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Updates a tag based on the data properties provided in the request body. <br><blockquote><strong>Note:</strong> Updates to tags made via the REST API  will not be reflected on the board in realtime. To see REST API updates to tags on a board,  you need to refresh the board. This applies to the following endpoints:  [Attach tag to item](https://developers.miro.com/reference/attach-tag-to-item),  [Remove tag from item](https://developers.miro.com/reference/remove-tag-from-item),   [Delete tag](https://developers.miro.com/reference/delete-tag).</blockquote><br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Update tag
   * @param boardId Unique identifier (ID) of the board where you want to update a specific tag.
   * @param tagId Unique identifier (ID) of the tag that you want to update.
   * @param tagUpdateRequest
   */
  async updateTag(
    boardId: string,
    tagId: string,
    tagUpdateRequest: TagUpdateRequest,
  ): Promise<{response: Response; body: TagWithLinks}> {
    const localVarPath = '/v2/boards/{board_id}/tags/{tag_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'tag_id' + '}', encodeURIComponent(String(tagId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateTag.')
    }
    // verify required parameter 'tagId' is not null or undefined
    if (tagId === null || tagId === undefined) {
      throw new Error('Required parameter tagId was null or undefined when calling updateTag.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(tagUpdateRequest, 'TagUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TagWithLinks')

    return {response, body}
  }

  /**
   * Deletes team member from team by id.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete team member from team
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param memberId The id of the Team Member
   */
  async enterpriseDeleteTeamMember(
    orgId: string,
    teamId: string,
    memberId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteTeamMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseDeleteTeamMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseDeleteTeamMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves team member by id.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get team member
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param memberId The id of the Team Member
   */
  async enterpriseGetTeamMember(
    orgId: string,
    teamId: string,
    memberId: string,
  ): Promise<{response: Response; body: TeamMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetTeamMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetTeamMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseGetTeamMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamMember')

    return {response, body}
  }

  /**
   * Retrieves team members by cursor.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List team members
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param limit
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   * @param role  Role query. Filters members by role using full word match. Accepted values are: * \&quot;member\&quot;:     Team member with full member permissions. * \&quot;admin\&quot;:      Admin of a team. Team member with permission to manage team. * \&quot;non_team\&quot;:   External user, non-team user. * \&quot;team_guest\&quot;: (Deprecated) Team-guest user, user with access only to a team without access to organization.
   */
  async enterpriseGetTeamMembers(
    orgId: string,
    teamId: string,
    query?: {
      limit?: number

      cursor?: string

      role?: string
    },
  ): Promise<{response: Response; body: TeamMembersPage}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetTeamMembers.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetTeamMembers.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.role !== undefined) {
      localVarQueryParameters.append('role', ObjectSerializer.serialize(query?.role, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamMembersPage')

    return {response, body}
  }

  /**
   * Invites a new Miro user to an existing team. The user must exist in your Miro organization. Users who do not exist in your Miro organization can be invited to the team via [SCIM](https://developers.miro.com/docs/scim) and an external identity provider, such as Okta or Azure Active Directory.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Invite team members
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param teamMemberInvite
   */
  async enterpriseInviteTeamMember(
    orgId: string,
    teamId: string,
    teamMemberInvite: TeamMemberInvite,
  ): Promise<{response: Response; body: TeamMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseInviteTeamMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseInviteTeamMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(teamMemberInvite, 'TeamMemberInvite')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamMember')

    return {response, body}
  }

  /**
   * Updates team member role in team by id.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update team member
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param memberId The id of the Team Member
   * @param teamMemberChanges
   */
  async enterpriseUpdateTeamMember(
    orgId: string,
    teamId: string,
    memberId: string,
    teamMemberChanges: TeamMemberChanges,
  ): Promise<{response: Response; body: TeamMember}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateTeamMember.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateTeamMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseUpdateTeamMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(teamMemberChanges, 'TeamMemberChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamMember')

    return {response, body}
  }

  /**
   * Retrieves default team settings of an existing organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get default team settings
   * @param orgId The id of an Organization.
   */
  async enterpriseGetDefaultTeamSettings(orgId: string): Promise<{response: Response; body: TeamSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/default_teams_settings'.replace(
      '{' + 'org_id' + '}',
      encodeURIComponent(String(orgId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetDefaultTeamSettings.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamSettings')

    return {response, body}
  }

  /**
   * Retrieves team settings of an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get team settings
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   */
  async enterpriseGetTeamSettings(orgId: string, teamId: string): Promise<{response: Response; body: TeamSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetTeamSettings.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetTeamSettings.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamSettings')

    return {response, body}
  }

  /**
   * Updates team settings of an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update team settings
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param teamSettingsChanges
   */
  async enterpriseUpdateTeamSettings(
    orgId: string,
    teamId: string,
    teamSettingsChanges: TeamSettingsChanges,
  ): Promise<{response: Response; body: TeamSettings}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/settings'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateTeamSettings.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateTeamSettings.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(teamSettingsChanges, 'TeamSettingsChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamSettings')

    return {response, body}
  }

  /**
   * Adds a user group to a team in an organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a><br/> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>\'
   * @summary Create user group to team connection
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param createTeamGroupRequest
   */
  async enterpriseTeamsCreateGroup(
    orgId: string,
    teamId: string,
    createTeamGroupRequest: CreateTeamGroupRequest,
  ): Promise<{response: Response; body: TeamGroup}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseTeamsCreateGroup.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseTeamsCreateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createTeamGroupRequest, 'CreateTeamGroupRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamGroup')

    return {response, body}
  }

  /**
   * Removes a user group from a team in an existing organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete user group to team connection
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param groupId The ID of a user group.
   */
  async enterpriseTeamsDeleteGroup(
    orgId: string,
    teamId: string,
    groupId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseTeamsDeleteGroup.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseTeamsDeleteGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseTeamsDeleteGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information about a specific user group of a team.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get user group of a team
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param groupId The ID of a user group.
   */
  async enterpriseTeamsGetGroup(
    orgId: string,
    teamId: string,
    groupId: string,
  ): Promise<{response: Response; body: TeamGroup}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseTeamsGetGroup.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseTeamsGetGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseTeamsGetGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamGroup')

    return {response, body}
  }

  /**
   * Retrieves the list of user groups that are part of a team in an organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List of user group to team connections
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param limit The maximum number of user groups in the result list.
   * @param cursor A representation of the position of a user group in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseTeamsGetGroups(
    orgId: string,
    teamId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: TeamGroupsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}/groups'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseTeamsGetGroups.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseTeamsGetGroups.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamGroupsPage')

    return {response, body}
  }

  /**
   * Creates a new team in an existing organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create team
   * @param orgId The ID of an organization.
   * @param createTeamRequest
   */
  async enterpriseCreateTeam(
    orgId: string,
    createTeamRequest: CreateTeamRequest,
  ): Promise<{response: Response; body: Team}> {
    const localVarPath = '/v2/orgs/{org_id}/teams'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseCreateTeam.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createTeamRequest, 'CreateTeamRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Team')

    return {response, body}
  }

  /**
   * Deletes an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete team
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   */
  async enterpriseDeleteTeam(orgId: string, teamId: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteTeam.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseDeleteTeam.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves team information for an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get team
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   */
  async enterpriseGetTeam(orgId: string, teamId: string): Promise<{response: Response; body: Team}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetTeam.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGetTeam.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Team')

    return {response, body}
  }

  /**
   * Retrieves list of teams in an existing organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List teams
   * @param orgId The ID of an organization.
   * @param limit
   * @param cursor An indicator of the position of a page in the full set of results. To obtain the first page leave it empty. To obtain subsequent pages set it to the value returned in the cursor field of the previous request.
   * @param name Name query. Filters teams by name using case insensitive partial match. A value \&quot;dev\&quot; will return both \&quot;Developer\&#39;s team\&quot; and \&quot;Team for developers\&quot;.
   */
  async enterpriseGetTeams(
    orgId: string,
    query?: {
      limit?: number

      cursor?: string

      name?: string
    },
  ): Promise<{response: Response; body: TeamsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/teams'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetTeams.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    if (query?.name !== undefined) {
      localVarQueryParameters.append('name', ObjectSerializer.serialize(query?.name, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TeamsPage')

    return {response, body}
  }

  /**
   * Updates an existing team.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update team
   * @param orgId The ID of an organization.
   * @param teamId The ID of a team.
   * @param teamChanges
   */
  async enterpriseUpdateTeam(
    orgId: string,
    teamId: string,
    teamChanges: TeamChanges,
  ): Promise<{response: Response; body: Team}> {
    const localVarPath = '/v2/orgs/{org_id}/teams/{team_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateTeam.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseUpdateTeam.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(teamChanges, 'TeamChanges')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Team')

    return {response, body}
  }

  /**
   * Adds a text item to a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Create text item
   * @param boardId Unique identifier (ID) of the board where you want to create the item.
   * @param textCreateRequest
   */
  async createTextItem(
    boardId: string,
    textCreateRequest: TextCreateRequest,
  ): Promise<{response: Response; body: TextItem}> {
    const localVarPath = '/v2/boards/{board_id}/texts'.replace(
      '{' + 'board_id' + '}',
      encodeURIComponent(String(boardId)),
    )
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling createTextItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(textCreateRequest, 'TextCreateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TextItem')

    return {response, body}
  }

  /**
   * Deletes a text item from the board<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 3</a><br/>
   * @summary Delete text item
   * @param boardId Unique identifier (ID) of the board from which you want to delete the item.
   * @param itemId Unique identifier (ID) of the item that you want to delete.
   */
  async deleteTextItem(boardId: string, itemId: string): Promise<{response: Response; body: object}> {
    const localVarPath = '/v2/boards/{board_id}/texts/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling deleteTextItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling deleteTextItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'object')

    return {response, body}
  }

  /**
   * Retrieves information for a specific text item on a board.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/>
   * @summary Get text item
   * @param boardId Unique identifier (ID) of the board from which you want to retrieve a specific item.
   * @param itemId Unique identifier (ID) of the item that you want to retrieve.
   */
  async getTextItem(boardId: string, itemId: string): Promise<{response: Response; body: TextItem}> {
    const localVarPath = '/v2/boards/{board_id}/texts/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling getTextItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling getTextItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TextItem')

    return {response, body}
  }

  /**
   * Updates a text item on a board based on the data and style properties provided in the request body.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>boards:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 2</a><br/>
   * @summary Update text item
   * @param boardId Unique identifier (ID) of the board where you want to update the item.
   * @param itemId Unique identifier (ID) of the item that you want to update.
   * @param textUpdateRequest
   */
  async updateTextItem(
    boardId: string,
    itemId: string,
    textUpdateRequest: TextUpdateRequest,
  ): Promise<{response: Response; body: TextItem}> {
    const localVarPath = '/v2/boards/{board_id}/texts/{item_id}'
      .replace('{' + 'board_id' + '}', encodeURIComponent(String(boardId)))
      .replace('{' + 'item_id' + '}', encodeURIComponent(String(itemId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'boardId' is not null or undefined
    if (boardId === null || boardId === undefined) {
      throw new Error('Required parameter boardId was null or undefined when calling updateTextItem.')
    }
    // verify required parameter 'itemId' is not null or undefined
    if (itemId === null || itemId === undefined) {
      throw new Error('Required parameter itemId was null or undefined when calling updateTextItem.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(textUpdateRequest, 'TextUpdateRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'TextItem')

    return {response, body}
  }

  /**
   * Creates a new user in the organization. <br><br> <br>Note</b>: All newly provisioned users are added to the default team.
   * @summary Create user
   * @param createUserResource
   */
  async createUser(createUserResource: CreateUserResource): Promise<{response: Response; body: UserResource}> {
    const localVarPath = '/Users'
    let localVarQueryParameters = new URLSearchParams()

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createUserResource, 'CreateUserResource')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UserResource')

    return {response, body}
  }

  /**
   * Deletes a single user from the organization.<br><br> Note: A user who is the last admin in the team or the last admin in the organization cannot be deleted. User must be a member in the organization to be deleted. Users that have guest role in the organization cannot be deleted. <br><br> After a user is deleted, the ownership of all the boards that belong to the deleted user is transferred to the oldest team member who currently has an admin role.
   * @summary Delete user
   * @param id User ID. A server-assigned, unique identifier for this user.
   */
  async deleteUser(id: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/Users/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling deleteUser.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves a single user resource. <br><b> <br>Note</b>: Returns only users that are members in the organization. It does not return users that are added in the organization as guests.
   * @summary Get user
   * @param id User ID of the user to be retrieved
   * @param attributes A comma-separated list of attribute names to return in the response. &lt;br&gt;&lt;br&gt; &lt;br&gt;Example attributes&lt;/b&gt; - id, userName, displayName, name, userType, active, emails, photos, groups, roles. &lt;br&gt;&lt;br&gt; &lt;br&gt;Note&lt;/b&gt;: It is also possible to fetch attributes within complex attributes, for Example: emails.value
   */
  async getUser(
    id: string,
    query?: {
      attributes?: string
    },
  ): Promise<{response: Response; body: UserResource}> {
    const localVarPath = '/Users/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling getUser.')
    }

    if (query?.attributes !== undefined) {
      localVarQueryParameters.append('attributes', ObjectSerializer.serialize(query?.attributes, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UserResource')

    return {response, body}
  }

  /**
   * Retrieves the list of users in your organization. <br><b> <br>Note</b>: The API returns users that are members in the organization, it does not return users that are added in the organization as guests.
   * @summary List users
   * @param attributes A comma-separated list of attribute names to return in the response. &lt;br&gt;&lt;br&gt; Example attributes: id, userName, displayName, name, userType, active, emails, photos, groups, roles. You can also retrieve attributes within complex attributes, for Example: emails.value. The API also supports sorting and the filter parameter.
   * @param filter You can request a subset of resources by specifying the filter query parameter containing a filter expression. Attribute names and attribute operators used in filters are not case sensitive. The filter parameter must contain at least one valid expression. Each expression must contain an attribute name followed by an attribute operator and an optional value. &lt;br&gt;eq &#x3D; equal&lt;br&gt; ne &#x3D; not equal&lt;br&gt; co &#x3D; contains&lt;br&gt; sw &#x3D; starts with&lt;br&gt; ew &#x3D; ends with&lt;br&gt; pr &#x3D; preset (has value)&lt;br&gt; gt &#x3D; greater than&lt;br&gt; ge &#x3D; greater than or equal to&lt;br&gt; lt &#x3D; less than&lt;br&gt; le &#x3D; less than or equal to&lt;br&gt; and &#x3D; Logical \&quot;and\&quot;&lt;br&gt; or &#x3D; Logical \&quot;or\&quot;&lt;br&gt; not &#x3D; \&quot;Not\&quot; function&lt;br&gt; () &#x3D; Precedence grouping &lt;br&gt;The value must be passed within parenthesis. &lt;br&gt;&lt;br&gt; &lt;u&gt;Example filters&lt;/u&gt;:&lt;br&gt;&lt;br&gt; For fetching  users with user name as user@miro.com: userName eq \&quot;user@miro.com\&quot; &lt;br&gt;&lt;br&gt; For fetching all active users in the organization: active eq true &lt;br&gt;&lt;br&gt; For fetching users with \&quot;user\&quot; in their displayName: displayName co \&quot;user\&quot; &lt;br&gt;&lt;br&gt; For fetching users that are member of a specific group (user group): groups.value eq \&quot;3458764577585056871\&quot; &lt;br&gt;&lt;br&gt; For fetching users that are not of userType Full: userType ne \&quot;Full\&quot;
   * @param startIndex Use startIndex in combination with count query parameters to receive paginated results. &lt;br&gt;&lt;br&gt; start index is 1-based. &lt;br&gt;&lt;br&gt; Example: startIndex&#x3D;1
   * @param count Specifies the maximum number of query results per page. &lt;br&gt;&lt;br&gt; Use count in combination with startIndex query parameters to receive paginated results. &lt;br&gt;&lt;br&gt; The count query parameter is set to 100 by default and the maximum value allowed for this parameter is 1000. &lt;br&gt;&lt;br&gt; Example: count&#x3D;12
   * @param sortBy Specifies the attribute whose value will be used to order the response. &lt;br&gt;&lt;br&gt; Example: sortBy&#x3D;userName, sortBy&#x3D;emails.value
   * @param sortOrder Defines the order in which the sortBy parameter is applied. &lt;br&gt;&lt;br&gt; Example: sortOrder&#x3D;ascending
   */
  async listUsers(query?: {
    attributes?: string

    filter?: string

    startIndex?: number

    count?: number

    sortBy?: string

    sortOrder?: 'ascending' | 'descending'
  }): Promise<{response: Response; body: UserListResponse}> {
    const localVarPath = '/Users'
    let localVarQueryParameters = new URLSearchParams()

    if (query?.attributes !== undefined) {
      localVarQueryParameters.append('attributes', ObjectSerializer.serialize(query?.attributes, 'string'))
    }

    if (query?.filter !== undefined) {
      localVarQueryParameters.append('filter', ObjectSerializer.serialize(query?.filter, 'string'))
    }

    if (query?.startIndex !== undefined) {
      localVarQueryParameters.append('startIndex', ObjectSerializer.serialize(query?.startIndex, 'number'))
    }

    if (query?.count !== undefined) {
      localVarQueryParameters.append('count', ObjectSerializer.serialize(query?.count, 'number'))
    }

    if (query?.sortBy !== undefined) {
      localVarQueryParameters.append('sortBy', ObjectSerializer.serialize(query?.sortBy, 'string'))
    }

    if (query?.sortOrder !== undefined) {
      localVarQueryParameters.append(
        'sortOrder',
        ObjectSerializer.serialize(query?.sortOrder, "'ascending' | 'descending'"),
      )
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UserListResponse')

    return {response, body}
  }

  /**
   * Updates an existing user resource, overwriting values for specified attributes. Attributes that are not provided will remain unchanged. PATCH operation only updates the fields provided. <br><br> Note: If  the user is not a member in the organization, they cannot be updated. Additionally, users with guest role in the organization cannot be updated.
   * @summary Patch user
   * @param id User ID. A server-assigned, unique identifier for this user.
   * @param patchUserResource Payload to update user information. &lt;br&gt;&lt;br&gt; The body of a PATCH request must contain the attribute &#x60;Operations&#x60;, and its value is an array of one or more PATCH operations. Each PATCH operation object must have exactly one \&quot;op\&quot; member.
   */
  async patchUser(id: string, patchUserResource: PatchUserResource): Promise<{response: Response; body: UserResource}> {
    const localVarPath = '/Users/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling patchUser.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(patchUserResource, 'PatchUserResource')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UserResource')

    return {response, body}
  }

  /**
   * Updates an existing user resource. This is the easiest way to replace user information. <br><br> If the user is deactivated, <br> userName, userType, and roles.value cannot be updated. <br> emails.value, emails.display, emails.primary get ignored and do not return any error. <br><br> Note: If the user is not a member in the organization, they cannot be updated. Additionally, users with guest role in the organization cannot be updated.
   * @summary Replace user
   * @param id User ID. A server-assigned, unique identifier for this user.
   * @param userResource Payload to update user information.
   */
  async replaceUser(id: string, userResource: UserResource): Promise<{response: Response; body: UserResource}> {
    const localVarPath = '/Users/{id}'.replace('{' + 'id' + '}', encodeURIComponent(String(id)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'id' is not null or undefined
    if (id === null || id === undefined) {
      throw new Error('Required parameter id was null or undefined when calling replaceUser.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PUT',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(userResource, 'UserResource')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'UserResource')

    return {response, body}
  }

  /**
   * Adds a member to a user group in an organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create user group member
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param createGroupMemberRequest
   */
  async enterpriseCreateGroupMember(
    orgId: string,
    groupId: string,
    createGroupMemberRequest: CreateGroupMemberRequest,
  ): Promise<{response: Response; body: GroupMember}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseCreateGroupMember.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseCreateGroupMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createGroupMemberRequest, 'CreateGroupMemberRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupMember')

    return {response, body}
  }

  /**
   * Removes a member from a user group in an organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete user group member
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param memberId The ID of a group member.
   */
  async enterpriseDeleteGroupMember(
    orgId: string,
    groupId: string,
    memberId: string,
  ): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteGroupMember.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseDeleteGroupMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseDeleteGroupMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves information about a user group member in an organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get user group member
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param memberId The ID of a group member.
   */
  async enterpriseGetGroupMember(
    orgId: string,
    groupId: string,
    memberId: string,
  ): Promise<{response: Response; body: GroupMember}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/members/{member_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
      .replace('{' + 'member_id' + '}', encodeURIComponent(String(memberId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetGroupMember.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseGetGroupMember.')
    }
    // verify required parameter 'memberId' is not null or undefined
    if (memberId === null || memberId === undefined) {
      throw new Error('Required parameter memberId was null or undefined when calling enterpriseGetGroupMember.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupMember')

    return {response, body}
  }

  /**
   * Retrieves the list of members who are part of a team in an existing organization.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a><br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List of user group members
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param limit The maximum number of members in the result list.
   * @param cursor A representation of the position of a member in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseGetGroupMembers(
    orgId: string,
    groupId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: GroupMembersPage}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetGroupMembers.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseGetGroupMembers.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupMembersPage')

    return {response, body}
  }

  /**
   * Add and remove members in one request. For example, remove user A and add user B. You can add or remove up to 500 users at a time.<br/> <h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a><br/> <h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> per item. For example, if you want to add 10 users and remove 5, the rate limiting applicable will be 750 credits. This is because each user addition or deletion takes Level 1 rate limiting of 50 credits, so 15 * 50 = 750.<br/> <h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Bulk edit of membership in user group
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param updateUserGroupMembersRequest
   */
  async enterpriseUpdateGroupMembers(
    orgId: string,
    groupId: string,
    updateUserGroupMembersRequest: UpdateUserGroupMembersRequest,
  ): Promise<{response: Response; body: Array<UpdateUserGroupMembersResultInner>}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/members'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateGroupMembers.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseUpdateGroupMembers.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateUserGroupMembersRequest, 'UpdateUserGroupMembersRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Array<UpdateUserGroupMembersResultInner>')

    return {response, body}
  }

  /**
   * Retrieves information of a team that the user group is a part of in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/><a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get user group team
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param teamId The ID of a team.
   */
  async enterpriseGroupsGetTeam(
    orgId: string,
    groupId: string,
    teamId: string,
  ): Promise<{response: Response; body: GroupTeam}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/teams/{team_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
      .replace('{' + 'team_id' + '}', encodeURIComponent(String(teamId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGroupsGetTeam.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseGroupsGetTeam.')
    }
    // verify required parameter 'teamId' is not null or undefined
    if (teamId === null || teamId === undefined) {
      throw new Error('Required parameter teamId was null or undefined when calling enterpriseGroupsGetTeam.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupTeam')

    return {response, body}
  }

  /**
   * Retrieves the list of teams that the user group is a part of.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/><a target=_blank href=https://developers.miro.com/reference/scopes>organizations:teams:read</a><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get teams of a user group
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param limit The maximum number of teams in the result list.
   * @param cursor A representation of the position of a team in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseGroupsGetTeams(
    orgId: string,
    groupId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: GroupTeamsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}/teams'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGroupsGetTeams.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseGroupsGetTeams.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupTeamsPage')

    return {response, body}
  }

  /**
   * Creates a new user group in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Create user group
   * @param orgId The ID of an organization.
   * @param createGroupRequest
   */
  async enterpriseCreateGroup(
    orgId: string,
    createGroupRequest: CreateGroupRequest,
  ): Promise<{response: Response; body: Group}> {
    const localVarPath = '/v2/orgs/{org_id}/groups'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseCreateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'POST',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(createGroupRequest, 'CreateGroupRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Group')

    return {response, body}
  }

  /**
   * Deletes a user group from an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 4</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Delete user group
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   */
  async enterpriseDeleteGroup(orgId: string, groupId: string): Promise<{response: Response; body?: any}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseDeleteGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseDeleteGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'DELETE',
      urlResource,
      undefined,

      this.logger,
    )

    const body = bodyAsJson

    return {response, body}
  }

  /**
   * Retrieves a user group in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Get user group
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   */
  async enterpriseGetGroup(orgId: string, groupId: string): Promise<{response: Response; body: Group}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseGetGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Group')

    return {response, body}
  }

  /**
   * Retrieves the list of user groups in an organization.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:read</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary List of user groups
   * @param orgId The ID of an organization.
   * @param limit The maximum number of user groups in the result list.
   * @param cursor A representation of the position of a user group in the full set of results. It is used to determine the first item of the resulting set. Leave empty to retrieve items from the beginning.
   */
  async enterpriseGetGroups(
    orgId: string,
    query?: {
      limit?: number

      cursor?: string
    },
  ): Promise<{response: Response; body: GroupsPage}> {
    const localVarPath = '/v2/orgs/{org_id}/groups'.replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseGetGroups.')
    }

    if (query?.limit !== undefined) {
      localVarQueryParameters.append('limit', ObjectSerializer.serialize(query?.limit, 'number'))
    }

    if (query?.cursor !== undefined) {
      localVarQueryParameters.append('cursor', ObjectSerializer.serialize(query?.cursor, 'string'))
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'GET',
      urlResource,
      undefined,

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'GroupsPage')

    return {response, body}
  }

  /**
   * Updates a user group in an organization.<br/>For user groups that are managed externally (for example, provisioned through SCIM), the <code>description</code> property cannot be changed, and the <code>name</code> property cannot be changed while <code>externalNameSynced</code> is <code>true</code>. For user groups that are not managed externally, the <code>externalNameSynced</code> property cannot be set. Requests that violate these rules return a <code>400</code> error.<br/><h3>Required scope</h3> <a target=_blank href=https://developers.miro.com/reference/scopes>organizations:groups:write</a> <br/><h3>Rate limiting</h3> <a target=_blank href=\"/reference/rate-limiting#rate-limit-tiers\">Level 1</a> <br/><h3>Enterprise only</h3> <p>This API is available only for <a target=_blank href=\"/reference/api-reference#enterprise-plan\">Enterprise plan</a> users. You can only use this endpoint if you have the role of a Company Admin. You can request temporary access to Enterprise APIs using <a target=_blank href=\"https://q2oeb0jrhgi.typeform.com/to/BVPTNWJ9\">this form</a>.</p>
   * @summary Update user group
   * @param orgId The ID of an organization.
   * @param groupId The ID of a user group.
   * @param updateGroupRequest
   */
  async enterpriseUpdateGroup(
    orgId: string,
    groupId: string,
    updateGroupRequest: UpdateGroupRequest,
  ): Promise<{response: Response; body: Group}> {
    const localVarPath = '/v2/orgs/{org_id}/groups/{group_id}'
      .replace('{' + 'org_id' + '}', encodeURIComponent(String(orgId)))
      .replace('{' + 'group_id' + '}', encodeURIComponent(String(groupId)))
    let localVarQueryParameters = new URLSearchParams()
    // verify required parameter 'orgId' is not null or undefined
    if (orgId === null || orgId === undefined) {
      throw new Error('Required parameter orgId was null or undefined when calling enterpriseUpdateGroup.')
    }
    // verify required parameter 'groupId' is not null or undefined
    if (groupId === null || groupId === undefined) {
      throw new Error('Required parameter groupId was null or undefined when calling enterpriseUpdateGroup.')
    }

    const urlResource = new URL(localVarPath, this.basePath)
    urlResource.search = localVarQueryParameters.toString()

    const {response, bodyAsJson} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      'PATCH',
      urlResource,
      JSON.stringify(ObjectSerializer.serialize(updateGroupRequest, 'UpdateGroupRequest')),

      this.logger,
    )

    const body = ObjectSerializer.deserialize(bodyAsJson, 'Group')

    return {response, body}
  }

  async call(method: string, url: string, body?: string | FormData) {
    const resource = new URL(url, this.basePath)
    const {bodyAsJson, response} = await makeJsonRequest(
      typeof this.accessToken === 'function' ? await this.accessToken() : this.accessToken,
      method,
      resource,
      body,

      this.logger,
    )

    return {body: bodyAsJson, response}
  }
}

export class HttpError extends Error {
  constructor(public response: Response, public body: any, public statusCode?: number) {
    super('HTTP request failed')
    this.name = 'HttpError'
  }
}

export async function makeJsonRequest(
  token: string,
  method: string,
  url: URL,
  body?: string | FormData,
  logger?: (...thing: any) => void,
  httpTimeout: number = 15000,
) {
  const options: RequestInit = {
    method,
    headers: {
      'User-Agent': `miro-api:${version}`,
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body,
    timeout: httpTimeout,
  }

  if (typeof body === 'string') {
    options.headers = {...options.headers, 'Content-Type': 'application/json'}
  }

  const hasLogger = typeof logger === 'function'

  if (hasLogger) logger('FETCH', url.toString(), options)

  const response = await fetch(url.toString(), options)

  if (hasLogger) logger('RESPONSE', response)

  let bodyAsJson: unknown
  try {
    bodyAsJson = await response.json()
  } catch (err) {
    // Body doesn't have valid json
  }

  if (hasLogger && bodyAsJson) logger('BODY', bodyAsJson)

  if (!response.ok) {
    throw new HttpError(response, bodyAsJson, response.status)
  }

  return {bodyAsJson, response}
}
