const service = require("../service/requestServices");

const send = (res, message, data, status = 200) => res.status(status).json({ success: true, message, data });
const create = async (req, res, next) => { try { send(res, "Draft created successfully", await service.createDraft(req.user._id, req.body), 201); } catch(e){next(e);} };
const mine = async (req, res, next) => { try { const data = await service.listMine(req.user._id); res.json({success:true,message:"Requests fetched successfully",data,count:data.length}); } catch(e){next(e);} };
const all = async (req, res, next) => { try { const data = await service.listAll(); res.json({success:true,message:"Requests fetched successfully",data,count:data.length}); } catch(e){next(e);} };
const one = async (req, res, next) => { try { send(res, "Request fetched successfully", await service.getOne(req.params.id, req.user)); } catch(e){next(e);} };
const edit = async (req, res, next) => { try { send(res, "Draft updated successfully", await service.updateDraft(req.params.id, req.user, req.body)); } catch(e){next(e);} };
const submit = async (req, res, next) => { try { send(res, "Request submitted successfully", await service.submitDraft(req.params.id, req.user)); } catch(e){next(e);} };
const discard = async (req, res, next) => { try { await service.discardDraft(req.params.id, req.user); send(res, "Draft discarded successfully", null); } catch(e){next(e);} };
const cancel = async (req, res, next) => { try { send(res, "Request cancelled successfully", await service.cancelPending(req.params.id, req.user)); } catch(e){next(e);} };
const decide = async (req, res, next) => { try { const data = await service.decidePending(req.params.id, req.user, req.body); send(res, req.body.status === "APPROVED" ? "Request approved successfully" : "Request rejected successfully", data); } catch(e){next(e);} };

module.exports = { create, mine, all, one, edit, submit, discard, cancel, decide };
